import {readDB} from "../utils/db.js"
import { basic_detailsModel} from '../config/db.js'
export async function adminMiddleware(req,res,next){
  const id=req.id;

  const exists=await basic_detailsModel.findById(id);
  if(!exists){
    return res.status(401).send({
      messsage:"user id not created yet"
    })
  }
  console.log(exists);
  if(exists.role=="Admin" || exists.role=="Manager"){
     next();
  }
  else{
    res.status(401).send({
      message:"you are not the admin"
    })
  }

}