import 'dotenv/config'
import express from "express";
import cors from "cors";
import connectDB from './src/config/connectDB.js';
import authRouter from './src/routes/auth.route.js';

const app = express();
const port = 5000;

connectDB();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use("/auth", authRouter);

app.listen(port, () => {
    console.log(`express app listening on port ${port}`)
})