import express from "express";
import { signup } from "../controllers/signupController.js";
import { signin } from "../controllers/signinController.js";
import { middleware } from "../middleware/authMiddleware.js";
const authRouter = express.Router();
authRouter.post("/signup", signup);
authRouter.post("/signin",signin);
export default authRouter;


