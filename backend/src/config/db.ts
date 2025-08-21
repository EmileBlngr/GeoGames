import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const dbUri = 'mongodb://127.0.0.1:27017/geogames';
    await mongoose.connect(dbUri);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
};

export default connectDB;
