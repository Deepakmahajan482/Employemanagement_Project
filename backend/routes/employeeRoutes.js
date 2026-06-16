import express from "express";


import { timeSignin, timeSignout, timeOfWork ,addEmployeeUnderManager,underEmployee, assignedProject} from "../controllers/EmployeeController.js"; 


import { middleware } from "../middleware/authMiddleware.js"; 

const employeeRouter = express.Router();

employeeRouter.post("/time/signin", middleware,timeSignin);
employeeRouter.post("/time/signout",middleware, timeSignout);
employeeRouter.get("/time/work/:date", middleware, timeOfWork);
employeeRouter.post("/add/employee/underManager",middleware,addEmployeeUnderManager);
employeeRouter.get("/team", middleware, underEmployee);
employeeRouter.get("/projects", middleware, assignedProject);
export default employeeRouter;