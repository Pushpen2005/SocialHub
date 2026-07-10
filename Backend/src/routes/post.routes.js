import { Router } from "express";
import { createPost,getAllPost,getPostofUser } from "../controller/post.controller.js";
import { identifyUser } from "../middleware/auth.middleware.js";
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage });

const postRouter = Router();

postRouter.post("/create-post", identifyUser, upload.single("image"), createPost);

postRouter.get("/allpost",getAllPost)

postRouter.get("/allpostofuser",identifyUser, getPostofUser)
export default postRouter;
