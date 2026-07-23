import File from '../models/File.js';
import { generateFileHash, encryptBuffer, decryptBuffer } from '../utils/encryptionUtils.js';
import { addFileToIPFS } from '../utils/ipfsService.js';
import axios from 'axios';

// @desc    Upload file to IPFS
// @route   POST /api/files/upload
// @access  Private
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { originalname, buffer } = req.file;
    const { expiryTime } = req.body;

    // 1. Generate Hash
    const fileHash = generateFileHash(buffer);

    // 2. Encrypt
    const { iv, encryptedData } = encryptBuffer(buffer);

    const ivBuffer = Buffer.from(iv, 'hex');
    const finalBufferToStore = Buffer.concat([ivBuffer, encryptedData]);

    // 3. Upload to IPFS via Pinata
    const cid = await addFileToIPFS(finalBufferToStore);

    // 4. Save metadata
    const newFile = await File.create({
      userId: req.user._id,
      fileName: originalname,
      cid,
      fileHash,
      expiryTime: expiryTime ? new Date(expiryTime) : undefined,
    });

    res.status(201).json({
      message: 'File uploaded successfully',
      file: newFile,
    });

  } catch (error) {
    console.error("Upload Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's uploaded files
// @route   GET /api/files/history
// @access  Private
export const getFileHistory = async (req, res) => {
  try {
    const files = await File.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(files);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Retrieve and decrypt file
// @route   GET /api/files/retrieve/:cid
// @access  Private
export const retrieveFile = async (req, res) => {
  try {
    const { cid } = req.params;

    const fileMeta = await File.findOne({
      cid,
      userId: req.user._id
    });

    if (!fileMeta) {
      return res.status(404).json({ message: "File not found or unauthorized" });
    }

    // check expiry
    if (fileMeta.expiryTime && new Date() > new Date(fileMeta.expiryTime)) {
      return res.status(410).json({ message: "File has expired" });
    }

    // fetch encrypted file from IPFS gateway
    const response = await axios.get(
      `https://gateway.pinata.cloud/ipfs/${cid}`,
      {
        responseType: "arraybuffer",
        headers: {
          Accept: "application/octet-stream"
        }
      }
    );

    const storedBuffer = Buffer.from(response.data);

    // first 16 bytes = IV
    const ivBuffer = storedBuffer.slice(0, 16);
    const encryptedData = storedBuffer.slice(16);

    const ivHex = ivBuffer.toString("hex");

    // decrypt
    const decryptedBuffer = decryptBuffer(encryptedData, ivHex);

    // verify integrity
    const currentHash = generateFileHash(decryptedBuffer);

    if (currentHash !== fileMeta.fileHash) {
      return res.status(400).json({
        message: "File integrity compromised"
      });
    }

    // send file
    res.set({
      "Content-Disposition": `attachment; filename="${fileMeta.fileName}"`,
      "Content-Type": "application/octet-stream"
    });

    res.send(decryptedBuffer);

  } catch (error) {
    console.error("Retrieve Error:", error);
    res.status(500).json({
      message: "Error retrieving file from IPFS"
    });
  }
};