import axios from "axios";
import FormData from "form-data";

export const addFileToIPFS = async (fileBuffer) => {
  try {
    const data = new FormData();

    data.append("file", fileBuffer, {
      filename: "upload"
    });

    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      data,
      {
        maxBodyLength: Infinity,
        headers: {
          ...data.getHeaders(),
          pinata_api_key: process.env.PINATA_API_KEY,
          pinata_secret_api_key: process.env.PINATA_SECRET_API_KEY
        }
      }
    );

    return response.data.IpfsHash;
  } catch (error) {
    console.error("Pinata upload error:", error.response?.data || error.message);
    throw error;
  }
};

export const getFileFromIPFS = async (cid) => {
  return `https://gateway.pinata.cloud/ipfs/${cid}`;
};