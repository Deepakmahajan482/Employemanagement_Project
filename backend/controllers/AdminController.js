import { basic_detailsModel,salaryModel,timeWorkModel,ManagerModel,ProjectsModel,pending_employeeModel} from '../config/db.js'

export const assigning_role=async(req,res)=>{
  const id=req.body.id;
  const role=req.body.role;
  const exists=await basic_detailsModel.findById(id);
  if(role!='Manager'){
  const manager=await ManagerModel.findOneAndDelete({Empid:id})
  console.log(manager)
  }
  if(!exists){
    return res.status(401).send({
      message:"user not found"
    })
  }
  exists.role=role;
  await exists.save();
  console.log(exists);
  res.status(200).send({
    message:"role updated successfully",
    data:exists
  })
}


//add new project
export const addProject=async(req,res)=>{
  const projectname=req.body.Project;
  const clientname=req.body.Client;
  const cost=req.body.Cost;
  const managerName=req.body.Manager;
  const managerGmail=req.body.Gmail;
  const exists=await basic_detailsModel.findOne({gmail:managerGmail,name:managerName,role:'Manager'})
  if(!exists){
    return res.status(400).send({
      message:"Please enter the valid manager gmail and name"
    })
  }
  const data={projectname,clientname,cost,managerName,managerGmail};
  const Project=await ProjectsModel.create(data);
  res.status(200).send({
    message:"project added successfully",
  })
}

export const addSalary=async(req,res)=>{
  const id=req.body.empId;
  const sal=req.body.salary;
  const exists=await salaryModel.findOne({empId:id});
  console.log(id)
  console.log(exists)
  if(!exists){
    return res.status(401).send({
      message:"the employee Id is not created yet"
    })
  }
  exists.salary=sal;
  await exists.save();
  res.status(200).send({
    message:"salary updated"
  })
}

export const addManager=async(req,res)=>{
  const id=req.body.empId;
  console.log(id);
  const exists=await basic_detailsModel.findById(id);
  console.log(exists);
  if(!exists){
    return res.status(403).send("the employee is not created yet so you will not assigned as a manager")
  }
  const exisiting=await ManagerModel.findOne({Empid:id});
  if(exisiting){
    return res.status(400).send({
      message:"you are already a manager"
    })
  }
  const manager=await ManagerModel.create({Empid:id});
 
  return res.status(200).send({
    message:"Assigned manager successfully"
  })

}


export const checkAddition = async (req, res) => {
    const id = req.body.empId;
    const approval = req.body.approval;

    const exists = await pending_employeeModel.findById(id);
  console.log(id,approval)
  console.log(exists)
    if (!exists) {
      return res.status(404).send({
        message: "Employee not found in pending database"
      });
    }

    // Reject Employee
    if (!approval) {
      await pending_employeeModel.findByIdAndDelete(id);

      return res.status(200).send({
        message: "Employee rejected successfully"
      });
    }

    // Add Employee to Main Employee Collection
    const employee = await basic_detailsModel.create({
      gmail: exists.gmail,
      name: exists.name,
      hashedPassword: exists.hashedPassword,
      role: exists.role,
      timeCreated: exists.timeCreated,
      contact:exists.contact
    });

    // Create Salary Record
    await salaryModel.create({
      empId: employee._id,
      name: employee.name,
      salary: 0,

    });

    // Create TimeWork Record
    await timeWorkModel.create({
      Empid: employee._id,
      attendence: []
    });

    // Remove from Pending Employees
    await pending_employeeModel.findByIdAndDelete(id);

    return res.status(201).send({
      message: "Employee added successfully",
    });
};



export const getSalary = async (req, res) => {
  const salaries = await salaryModel.find();

  const combined=[];
  for(let i=0;i<salaries.length;i++){
    const check=await basic_detailsModel.findById({_id:salaries[i].empId});
    const data={id:salaries[i].empId,salary:salaries[i].salary,name:check.name,gmail:check.gmail};

    combined.push(data);
  }

  res.json({
    success: true,
    details: combined
  });
};


export const getLength=async(req,res)=>{
  const emp=await basic_detailsModel.find();
  const project=await ProjectsModel.find();
  const manager=await ManagerModel.find();
  const pending=await pending_employeeModel.find();
  const data={
    emp:emp.length,
    project:project.length,
    manager:manager.length,
    pending:pending.length}
  res.status(200).send({
    details:data
  })
}

export const getPending=async(req,res)=>{
  const details=await pending_employeeModel.find();
  res.status(200).send({
    message:"the pending details are",
    details
  })
}

export const deleteProject=async(req,res)=>{
  const id=req.params.id;
  const details = await ProjectsModel.findByIdAndDelete(id);
  if(!details){
    return res.status(400).send({
      message:"Project not found"
    })
  }
  res.status(200).send({
    message:'Delete successfully'
  })
}