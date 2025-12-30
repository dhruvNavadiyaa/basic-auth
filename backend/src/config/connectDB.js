import mongoose from "mongoose";

export default async function connectDB() {
    try {
        const connection = await mongoose.connect(process.env.DB_CONNECTION_URI);
        console.log("database connected successfully!");
    } catch (error) {
        console.error(`db connection Error: ${error.message}`);
        process.exit(1);
    }
}