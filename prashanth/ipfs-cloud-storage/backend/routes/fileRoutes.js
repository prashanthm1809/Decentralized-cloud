import express from 'express';
import { uploadFile, getFileHistory, retrieveFile } from '../controllers/fileController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.post('/upload', protect, upload.single('file'), uploadFile);
router.get('/history', protect, getFileHistory);
router.get('/retrieve/:cid', protect, retrieveFile);

export default router;
