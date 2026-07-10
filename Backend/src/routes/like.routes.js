import { getLike,likePost,unlikePost } from "../controller/like.controller.js";
import { identifyUser } from "../middleware/auth.middleware.js";
import { Router } from "express";

const likeRouter = Router();

likeRouter.post("/like/:postId", identifyUser, likePost);

likeRouter.delete("/unlike/:postId", identifyUser, unlikePost);

likeRouter.get("/like/:postId", identifyUser, getLike);

export default likeRouter;