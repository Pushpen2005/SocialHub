import { Router } from "express";
import { followUser, unfollowUser, getSuggestions, getUserProfile } from "../controller/follow.controller.js";
import { identifyUser } from "../middleware/auth.middleware.js";

const followRouter = Router();

// Follow / Unfollow actions
followRouter.post('/follow/:id', identifyUser, followUser);
followRouter.delete('/unfollow/:id', identifyUser, unfollowUser);

// Discovery and profile metrics queries
followRouter.get('/suggestions', identifyUser, getSuggestions);
followRouter.get('/profile/:id', identifyUser, getUserProfile);

export default followRouter;