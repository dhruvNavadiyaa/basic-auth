import { user } from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "missing require fields!" });
        }
        const newUser = await user.create({ name, email, password });
        return res.status(200).json({ data: { name, email }, message: "user registed successfully" });
    } catch (error) {
        console.log("register error :", error)
        return res.status(500).json({ message: "something went wrong!" });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "missing require fields!" });
        }
        const existingUser = await user.findOne({ email, password });
        console.log(existingUser);
        if (!existingUser) {
            return res.status(404).json({ message: "user not found" });
        }
        const token = jwt.sign({ name: existingUser.name, email: existingUser.email }, "privateKey", { expiresIn: '1m' });

        return res.status(200).json({ data: { email, token }, message: "user login successfully" });
    } catch (error) {
        console.log("register error :", error)
        return res.status(500).json({ message: "something went wrong!" });
    }
};

export const varifyToken = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) {
            return res.status(400).json({ message: "token missing" });
        }

        const isvaified = jwt.verify(token, 'privateKey');
        if (!isvaified) {
            return res.status(401).json({ message: "jwt expired" });
        }
        console.log(isvaified)
        return res.status(200).json({ message: "token varified successfully" });
    } catch (error) {
        console.log("register error :", error)
        return res.status(500).json({ message: "something went wrong!" });
    }
};