import mongoose from 'mongoose'
const basic_detailsSchema=new mongoose.Schema({
    gmail:String,
    name:String,
    hashedPassword:String,
    role:String,
    timeCreated:Date,
    contact:Number
});

const salarySchema=new mongoose.Schema({
  id:Number,
  empId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"basic_details"
  },
  name:String,
  salary:String,
})

const timeWorkSchema=new mongoose.Schema({
 Empid:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "basic_details"
  },
  attendence:[
    {
      date:String,
      signin:String,
      signout:String
    }
  ]
})

const ManagerSchema=new mongoose.Schema({
  Empid:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"basic_details"
  },
  employess:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"basic_details"
  }]
})

const ProjectsSchema=new mongoose.Schema({
    projectname:String,
    clientname:String,
    cost:Number,
    managerName:String,
    managerGmail:String
})

const pending_employeeSchema=new mongoose.Schema({
  gmail:String,
    name:String,
    hashedPassword:String,
    role:String,
    timeCreated:Date,
    contact:String
})


const basic_detailsModel=mongoose.model('basic_details',basic_detailsSchema);

const salaryModel=mongoose.model('salary',salarySchema);

const ManagerModel=mongoose.model('Manager',ManagerSchema);

const ProjectsModel=mongoose.model('Projects',ProjectsSchema);

const timeWorkModel=mongoose.model('timeWork',timeWorkSchema);
const pending_employeeModel=mongoose.model('pending_employee',pending_employeeSchema);

export{
  basic_detailsModel,
  salaryModel,
  ManagerModel,
  ProjectsModel,
  pending_employeeModel,
  timeWorkModel
}