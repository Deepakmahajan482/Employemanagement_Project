import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { timing, signoutTiming } from "../schemas/timing.js";
import {timeWorkModel,ManagerModel,ProjectsModel, basic_detailsModel} from "../config/db.js";

export const timeSignin = async (req, res) => {
  const result = timing.safeParse(req.body);

  if (!result.success) {
    return res.status(400).send(result.error.flatten());
  }
  const id = req.id;
  console.log("Req ID:", id);

  const exists = await timeWorkModel.findOne({Empid:id});
  console.log(exists);
  
  if (!exists) {
    return res.status(401).send("empid not exists");
  }

  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const prevDate = yesterday.toISOString().split("T")[0];
  const record = exists.attendence.find(
  item => item.date === prevDate
);
  
  if (record) {
    if (record.signout == null) {
      record.signout = "18:00";
    }
  }

  // check if already signed in today
  const alreadyMark  = exists.attendence.find(
  item => item.date === today
);
  console.log(alreadyMark);
  
  if (alreadyMark) {
    return res.status(200).send("Signin already marked for today");
  }

  const time = {
    date: today,
    signin: result.data.signin,
    signout: null
  };

  exists.attendence.push(time);
  await exists.save();


  res.status(201).send({
    message: "Sign in updated!"
  });
};


//signout
export const timeSignout = async (req, res) => {
  const exists = signoutTiming.safeParse(req.body);
  console.log(exists)
  if (!exists.success) {
    return res.status(403).send({
      message: exists.error.flatten()
    });
  }


  const id = req.id;
  const signout = exists.data.signout;
  
  const result = await timeWorkModel.findOne({Empid:id});
  
  if (!result) {
    return res.status(401).send({ message: "user not created yet" });
  }
  
  const today = new Date().toISOString().split("T")[0];
  const finding = await result.attendence.find(user => user.date == today);
  
  if (!finding) {
    const date = today;
    const signin = "09:00";
    const data = { date, signin, signout };
    
    result.attendence.push(data);
    await result.save();
    return res.status(200).send({ message: "Signout marked with default signin" }); 
  }
  
  finding.signout = signout;
  await result.save();
  res.status(200).send({
    message: "sign out updated !"
  });
};


export const timeOfWork = async (req, res) => {
  const id = req.id;
  const exists = await timeWorkModel.findOne({Empid:id});
  
  if (!exists) {
    return res.status(401).send({ message: "user not found" });
  }
  
  const date = req.params.date;
  const finding = exists.attendence.find(user => user.date == date);
  
  if (!finding) {
    return res.status(403).send({ message: "Not found" });
  }
  
  const signin = finding.signin;
  const signout = finding.signout;

  const [inH, inM] = signin.split(":").map(Number);
  const [outH, outM] = signout.split(":").map(Number);

  const start = new Date();
  start.setHours(inH, inM, 0, 0);

  const end = new Date();
  end.setHours(outH, outM, 0, 0);
  const diffMs = end - start;
  const hours = diffMs / (1000 * 60 * 60);
  
  res.status(200).send({
    message: "time of work",
    "date": finding.date, // ✅ FIX: changed exists.date to finding.date
    "timework": hours
  });
};


export const addEmployeeUnderManager=async(req,res)=>{
  const id=req.id;
  const data=await ManagerModel.findOne({Empid:id});
  if (!data) {
    return res.status(401).send({ message: "you are not the manager of any team" });
  }
  const empId=req.body.empId;
  console.log(empId)
  const finding=await basic_detailsModel.findOne({_id:empId});
  if(!finding)return res.status(400).send({message:"the member is not in the data"})
  data.employess.push(empId);
  await data.save();
  return res.status(200).send({
    message:"employee added successfully"
  })
}

// under employee
export const underEmployee = async (req, res) => {
   try {
    const id = req.id;

    const team = await ManagerModel.findOne({ Empid: id })
      .populate("employess");   // 🔥 IMPORTANT

    if (!team) {
      return res.status(404).json({ message: "No team found" });
    }

    return res.status(200).json({
      message: team,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


// see all assigned projects
export const assignedProject = async (req, res) => {
  const id = req.id;
  const exists=await basic_detailsModel.findById(id);
  console.log(exists);
  const data = await ProjectsModel.find({managerGmail:exists.gmail});
  console.log(data)
  res.status(200).send({
    message: "the assigned projects are",
   data
  });
};