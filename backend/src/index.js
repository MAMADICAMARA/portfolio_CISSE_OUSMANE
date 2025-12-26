import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';

// Ensure we load the backend .env even if the process is started from repository root
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';

function maskUri(uri) {
  try {
    // mask password between first ':' after // and @
    return uri.replace(/(mongodb\+srv:\/\/[^:]+:)([^@]+)(@.*)/, '$1*****$3');
  } catch (e) {
    return uri;
  }
}

async function start() {
  try {
    console.log('Attempting MongoDB connection to', maskUri(MONGODB_URI));
    await mongoose.connect(MONGODB_URI, {
      autoIndex: true,
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
    });
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server — MongoDB connection error:');
    console.error(err && err.message ? err.message : err);
    process.exit(1);
  }
}

start();
