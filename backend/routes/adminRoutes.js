import express from "express";
import {getPending, deleteProject,assigning_role, getLength,checkAddition,getSalary,addProject,addManager,addSalary } from "../controllers/AdminController.js"; 
import { middleware } from "../middleware/authMiddleware.js"; 
import {adminMiddleware} from "../middleware/adminMiddleware.js";

const adminRouter = express.Router();

adminRouter.post("/assign/role", middleware,adminMiddleware,assigning_role);
adminRouter.post("/assign/project", middleware,adminMiddleware,addProject);
adminRouter.post("/assign/manager", middleware,adminMiddleware,addManager)
adminRouter.post("/assign/salary", middleware,adminMiddleware,addSalary);
adminRouter.get("/get/salary", middleware,adminMiddleware,getSalary);
adminRouter.post("/giveApproval", middleware,adminMiddleware,checkAddition);
adminRouter.get("/get/Length", middleware,adminMiddleware,getLength)
adminRouter.get("/get/PendingEmployees", middleware,adminMiddleware,getPending);
adminRouter.delete("/delete/project/:id", middleware,adminMiddleware,deleteProject);
export default adminRouter;