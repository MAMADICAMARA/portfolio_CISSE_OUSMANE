import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  const uri = process.env.MONGODB_URI;
  console.log('Using MONGODB_URI:', uri ? uri.replace(/:.*@/, ':***@') : '<<missing>>');
  try {
    await mongoose.connect(uri, { connectTimeoutMS: 10000 });
    console.log('OK: connecté à MongoDB');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Échec connexion:', err);
    process.exit(1);
  }
}

test();
