import express from "express";


import { accounts, member,deleteMember } from "../controllers/officeController.js"; 


import { middleware } from "../middleware/authMiddleware.js"; 

const officeRouter = express.Router();


officeRouter.get("/accounts",middleware, accounts);
officeRouter.get("/members",middleware, member);
officeRouter.delete("/deleteMemeber/:id", middleware,deleteMember);


export default officeRouter;