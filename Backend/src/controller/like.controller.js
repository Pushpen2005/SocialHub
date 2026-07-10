import Like from "../models/like.model.js";

export async function likePost(req, res) {
    try {
        const { postId } = req.params;
        const user = req.user._id;
        const isLiked = await Like.findOne({ user: user, post: postId });
        if (isLiked) {
            return res.status(400).json({ message: "You have already liked this post" });
        }
        const like = await Like.create({
            user: user,
            post: postId
        });
        res.status(201).json({ message: "Post liked successfully", like });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function unlikePost(req, res) {
    try {
        const { postId } = req.params;
        const user = req.user._id;
        const like = await Like.findOneAndDelete({ user: user, post: postId });
        if (!like) {
            return res.status(400).json({ message: "You have not liked this post" });
        }
        res.status(200).json({ message: "Post unliked successfully" });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export async function getLike(req, res) {
    try {
        const { postId } = req.params;
        const user = req.user._id;
        const likeCount = await Like.countDocuments({
            post: postId
        });
        const isLiked = await Like.findOne({ user: user, post: postId });
        return res.status(200).json({ message: "Post liked successfully", likeCount, isLiked: !!isLiked });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
}