import express from "express";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import postRouter from "./routes/post.routes.js";
import likeRouter from "./routes/like.routes.js";
import followRouter from "./routes/follow.routes.js";
import cookieParser from "cookie-parser";
const app = express();


app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRouter);
app.use("/api",likeRouter);
app.use("/api/follow", followRouter);

export default app;