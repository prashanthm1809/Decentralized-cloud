import mongoose from 'mongoose';

const fileSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    fileName: {
      type: String,
      required: true,
    },
    cid: {
      type: String,
      required: true,
    },
    fileHash: {
      type: String,
      required: true,
    },
    expiryTime: {
      type: Date,
      required: false, // Optional self-destruct timer
    },
  },
  {
    timestamps: true,
  }
);

const File = mongoose.model('File', fileSchema);

export default File;
