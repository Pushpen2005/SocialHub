import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config/config.js";
import sessionModel from "../models/session.model.js";
import crypto from "crypto";

const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");
/**
 * 
 * @param POST
 * /api/auth/register 
 * @returns 
 */

export async function register(req, res) {
    const { username, email, password } = req.body;
    const isUserExists = await userModel.findOne({ $or: [{ username }, { email }] });

    if (isUserExists) {
        return res.status(400).json({ message: "User already exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    });
    const refreshtoken = jwt.sign({
        id: user._id
    }, config.JWT_SECRET, { expiresIn: '7d' });

    const refreshTokenHash = hashToken(refreshtoken);

    const session = await sessionModel.create({
        userId: user._id,
        refreshTokenHash: refreshTokenHash,
        ip: req.ip,
        userAgent: req.get("User-Agent"),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
    });

    const accesstoken = jwt.sign({
        id: user._id,
        sessionId: session._id
    }, config.JWT_SECRET, { expiresIn: '15m' });


    res.cookie("refreshToken", refreshtoken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        },
        accessToken: accesstoken
    });
}
export async function login(req, res) {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username })

    if (!user) {
        return res.status(401).json({
            message: "Invalid username or password"
        })
    }

    const hashedPassword = user.password;
    const isPasswordValid = await bcrypt.compare(password, hashedPassword);

    if (!isPasswordValid) {
        return res.status(401).json({
            message: "Invalid username or password"
        })
    }

    const refreshToken = jwt.sign({
        id: user._id
    }, config.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    )

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const session = await sessionModel.create({
        userId: user._id,
        refreshTokenHash,
        ip: req.ip,
        userAgent: req.headers["user-agent"]
    })

    const accessToken = jwt.sign({
        id: user._id,
        sessionId: session._id
    }, config.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    )

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    res.status(200).json({
        message: "Logged in successfully",
        user: {
            username: user.username,
            email: user.email,
        },
        accessToken,
    })
}
/***
 * 
 * @param GET
 * /api/auth/getme
 * @returns 
 */

export async function getMe(req, res) {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        const decoded = jwt.verify(token, config.JWT_SECRET);
        const user = await userModel.findById(decoded.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({
            message: "User fetched successfully",
            user: {
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
}
/***
 * @param GET /api/auth/REFRESH-TOKEN
 */

export async function refreshToken(req, res) {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({ message: "No refresh token provided" });
    }

    try {
        const decoded = jwt.verify(refreshToken, config.JWT_SECRET);
        console.log("Decoded refresh token:", decoded);
        const hashedToken = hashToken(refreshToken);
        const session = await sessionModel.findOne({ refreshTokenHash: hashedToken, revoked: false });

        if (!session) {
            return res.status(403).json({ message: "Invalid refresh token" });
        }

        const newAccessToken = jwt.sign({ id: decoded.id, sessionId: session._id }, config.JWT_SECRET, { expiresIn: '15m' });

        const newRefreshToken = jwt.sign({ id: decoded.id }, config.JWT_SECRET, { expiresIn: '7d' });

        const newRefreshTokenHash = hashToken(newRefreshToken);

        session.refreshTokenHash = newRefreshTokenHash;
        await session.save();

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
        return res.status(200).json({
            message: "Access token refreshed successfully",
            accessToken: newAccessToken
        });
    } catch (error) {
        console.error("Error refreshing access token:", error);
        return res.status(403).json({ message: error.message || "Invalid or expired token" });
    }
}

export async function logout(req, res) {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(400).json({ message: "No refresh token provided" });
        }

        const hashedToken = hashToken(refreshToken);
        const session = await sessionModel.findOne({ refreshTokenHash: hashedToken, revoked: false });

        if (!session) {
            return res.status(400).json({ message: "Invalid refresh token" });
        }

        session.revoked = true;
        await session.save();

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });
        return res.status(200).json({ message: "Logged out successfully" });
    } catch (error) {
        console.error("Error during logout:", error);
        return res.status(500).json({ message: error.message || "Internal server error" });
    }
}