import {Router} from "express";
import {register,login,getMe,refreshToken,logout} from "../controller/auth.controller.js";


const authRouter = Router();

authRouter.post("/register", register);
 

authRouter.post("/login", login);

authRouter.get("/getme", getMe);

authRouter.get("/refresh-token", refreshToken);

authRouter.get("/logout", logout);
export default authRouter;