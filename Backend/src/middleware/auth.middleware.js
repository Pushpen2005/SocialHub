import jwt from "jsonwebtoken";
import config from "../config/config.js";
import userModel from "../models/user.model.js";

export async function identifyUser(req, res, next) {
    try {       
        let token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            token = req.cookies.refreshToken;
        }

        if (!token) {
            return res.status(401).json({
                message: "No token provided",
            });
        }

        let decoded = null;
        try {
            decoded = jwt.verify(token, config.JWT_SECRET);
        } catch (err) {
            return res.status(401).json({
                message: "User not authorized"
            });
        }

        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(500).json({
            message: error.message,
        });
    }
}