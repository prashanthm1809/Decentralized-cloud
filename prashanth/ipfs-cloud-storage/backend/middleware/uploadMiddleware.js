import multer from 'multer';
import path from 'path';

// Define storage: in-memory is best as we process it and send to IPFS directly
const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
});

export default upload;
