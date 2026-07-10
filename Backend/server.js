import app from './src/app.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './src/config/database.js';


dotenv.config();

connectDB()
    .catch((err) => {
        console.error("MongoDB connection failed:", err);
        process.exit(1);
    });
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});     
