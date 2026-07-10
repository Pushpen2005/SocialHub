import dotenv from "dotenv";
dotenv.config();

if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
    throw new Error("Missing required environment variables");
}
if (!process.env.IMAGEKIT_API_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
    throw new Error("Missing required ImageKit environment variables");
}   
  

const config = {
    JWT_SECRET: process.env.JWT_SECRET,
    MONGO_URI: process.env.MONGO_URI,
    IMAGEKIT_API_KEY: process.env.IMAGEKIT_API_KEY,
    IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY,
    IMAGEKIT_URL_ENDPOINT: process.env.IMAGEKIT_URL_ENDPOINT
}

export default config;