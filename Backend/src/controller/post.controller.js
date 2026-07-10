import Post from "../models/post.model.js";
import ImageKit, { toFile } from '@imagekit/nodejs';

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

export async function createPost(req, res) {
    console.log("File:", req.file);
    console.log("Body:", req.body);
    const file = await client.files.upload({

        file: await toFile(Buffer.from(req.file.buffer), 'req.file.originalname'),
        fileName: 'req.file.originalname',
        folder: 'socialhub-clone'
    });
    const post = await Post.create({
        user: req.user._id,
        imageUrl: file.url,
        caption: req.body.caption,
    })
    return res.status(201).json({
        message: "Post created successfully",
        post,
    })
}

export async function getAllPost(req, res) {
    try {
        const posts = await Post.find().populate("user", "username email");
        return res.status(200).json({
            message: "Posts fetched successfully",
            posts,
        })
    }
    catch (error) {
        return res.status(500).json({
            message: error.message,
        })
    }
}

export async function getPostofUser(req, res) {
    try {
        const userId = req.query.userId || req.user._id;
        const post = await Post.find({ user: userId }).populate("user", "username email");
        return res.status(200).json({
            message: "Post fetched successfully",
            post: post || [],
        })
    }
    catch (error) {
        return res.status(500).json({
            message: "Internal server error",
        })
    }
}