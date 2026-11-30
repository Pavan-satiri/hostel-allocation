import 'dotenv/config';
import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '../backend/.env') });

export const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hostelmatrix';

export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 3000
    });
    console.log(`[MongoDB] Successfully connected to ${MONGODB_URI}`);
    return mongoose.connection;
  } catch (err) {
    console.warn(`[MongoDB] Warning: Could not reach MongoDB at ${MONGODB_URI} (${err.message}).`);
    console.log(`[MongoDB] -> You can set your MongoDB Atlas URI in backend/.env: MONGODB_URI=mongodb+srv://...`);
    return null;
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
