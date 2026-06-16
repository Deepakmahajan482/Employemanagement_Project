import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { pending_employeeModel,basic_detailsModel} from '../config/db.js'
import { userSchema } from "../schemas/userSchema.js";
import {getIds,incrementIds} from "../utils/idStore.js"


export const signup=async(req,res)=>{
  const result=userSchema.safeParse(req.body);
  if(!result.success){
   return res.send(result.error.flatten());
  }
  
  const gmail=result.data.gmail;
  const existing=await basic_detailsModel.findOne({gmail});
  if(existing){
    return res.status(403).send({
      message:"user already created "
    })
  }
  const checkInPending=await pending_employeeModel.findOne({gmail});
  if(checkInPending){
    return res.status(401).send({
      message:"you are already in the pending database"
    })
  }
  const name=result.data.name;
  const hashedPassword = await bcrypt.hash(result.data.password, 10);
  const role=result.data.role;
  const contact=result.data.contact;

  const timeCreated=new Date();
  const data={
    name,gmail,hashedPassword,role,timeCreated,contact
  }
    console.log(data);
   const user=await pending_employeeModel.create(data);
  res.status(201).json({
    message: "please wait for the admin confirmation",
   
  });

}

