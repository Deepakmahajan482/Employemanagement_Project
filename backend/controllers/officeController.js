import {ProjectsModel,basic_detailsModel,salaryModel,timeWorkModel,ManagerModel} from '../config/db.js';
// revenue
export const accounts=async(req,res)=>{
  const projects = await ProjectsModel.find();
  
  res.status(200).send({
    message:"details show successfully",
    details:projects
  })
}



//member detail
export const member=async(req,res)=>{
 const data=await basic_detailsModel.find();
  let details=[];
  for(let i=0;i<data.length;i++){
    let d={id:data[i].id,name:data[i].name,gmail:data[i].gmail,date:data[i].timeCreated,role:data[i].role,contact:data[i].contact};
    details.push(d);
  }
  res.status(200).send({
    message:"member details successfully show",
    details
  })
}


//delete the members

 export const deleteMember = async (req, res) => {
    const id = req.params.id;

    const member = await basic_detailsModel.findByIdAndDelete(id);
    await salaryModel.deleteMany({ empId: id });
    await timeWorkModel.deleteMany({ Empid: id });
    await ManagerModel.deleteMany({ Empid: id });
    const  manager=await ManagerModel.findByIdAndDelete(id);
    if (!member) {
      return res.status(404).send({
        message: "Member not found"
      });
    }

    

    res.status(200).send({
      message: "Member deleted successfully"
    });

  
};


