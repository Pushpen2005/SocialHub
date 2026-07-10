import mongoose from "mongoose";
import followModel from "../models/follow.model.js";
import userModel from "../models/user.model.js";
import Post from "../models/post.model.js";

// Follow User
export async function followUser(req, res) {
    try {
        const followerId = req.user._id;
        const followeeId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(followeeId)) {
            return res.status(400).json({
                message: "Invalid user id",
            });
        }

        if (followerId.toString() === followeeId) {
            return res.status(400).json({
                message: "You cannot follow yourself",
            });
        }

        const user = await userModel.findById(followeeId);

        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const alreadyFollowing = await followModel.findOne({
            follower: followerId,
            followee: followeeId,
        });

        if (alreadyFollowing) {
            return res.status(409).json({
                message: "You are already following this user",
            });
        }

        const follow = await followModel.create({
            follower: followerId,
            followee: followeeId,
            status: "accepted", // Auto-accept follows for simplicity
        });

        return res.status(201).json({
            message: "User followed successfully",
            follow,
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
}

// Unfollow User
export async function unfollowUser(req, res) {
    try {
        const followerId = req.user._id;
        const followeeId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(followeeId)) {
            return res.status(400).json({
                message: "Invalid user id",
            });
        }

        const follow = await followModel.findOne({
            follower: followerId,
            followee: followeeId,
        });

        if (!follow) {
            return res.status(404).json({
                message: "You are not following this user",
            });
        }

        await follow.deleteOne();

        return res.status(200).json({
            message: "User unfollowed successfully",
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
}

// Discover / List other users with follow status
export async function getSuggestions(req, res) {
    try {
        const currentUserId = req.user._id;
        
        // Fetch all other users
        const users = await userModel.find({ _id: { $ne: currentUserId } }).select("username email");
        
        // Fetch current user's follow records
        const follows = await followModel.find({ follower: currentUserId });
        const followedUserIds = follows.map((f) => f.followee.toString());

        const suggestions = users.map((user) => ({
            _id: user._id,
            username: user.username,
            email: user.email,
            isFollowing: followedUserIds.includes(user._id.toString()),
        }));

        return res.status(200).json({
            message: "Suggestions fetched successfully",
            users: suggestions,
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
}

// Get profile statistics and follow status for a user
export async function getUserProfile(req, res) {
    try {
        const currentUserId = req.user._id;
        let targetUserId = req.params.id;

        // Resolve "me" to logged-in user
        if (targetUserId === "me") {
            targetUserId = currentUserId.toString();
        }

        if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
            return res.status(400).json({
                message: "Invalid user id",
            });
        }

        const user = await userModel.findById(targetUserId).select("username email");
        if (!user) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        // Count posts
        const postsCount = await Post.countDocuments({ user: targetUserId });

        // Count followers
        const followersCount = await followModel.countDocuments({ followee: targetUserId });

        // Count following
        const followingCount = await followModel.countDocuments({ follower: targetUserId });

        // Check if current user is following target user
        let isFollowing = false;
        if (currentUserId.toString() !== targetUserId) {
            const followRecord = await followModel.findOne({
                follower: currentUserId,
                followee: targetUserId,
            });
            isFollowing = !!followRecord;
        }

        return res.status(200).json({
            message: "Profile fetched successfully",
            profile: {
                _id: user._id,
                username: user.username,
                email: user.email,
                postsCount,
                followersCount,
                followingCount,
                isFollowing,
                isMe: currentUserId.toString() === targetUserId,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Internal Server Error",
        });
    }
}