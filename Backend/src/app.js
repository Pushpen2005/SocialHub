import express from "express";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import postRouter from "./routes/post.routes.js";
import likeRouter from "./routes/like.routes.js";
import followRouter from "./routes/follow.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();


app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://social-hub-amber.vercel.app",
    ],
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRouter);
app.use("/api",likeRouter);
app.use("/api/follow", followRouter);

export default app;