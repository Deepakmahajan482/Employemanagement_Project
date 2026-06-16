import React from 'react'
import { toast, Toaster } from 'react-hot-toast';
import './AdminDashboard.css'
import {useNavigate} from 'react-router-dom'
import { FaHome } from "react-icons/fa";
import { IoMdPersonAdd } from "react-icons/io";
import { IoIosLogOut } from "react-icons/io";
import { FaMoneyCheckAlt } from "react-icons/fa";
import { IoPersonAdd } from "react-icons/io5";
import { FaFileAlt } from "react-icons/fa";
const SideBar = () => {
   const navigate=useNavigate();
async function sideBar(e,value){
  e.preventDefault();
  if(value==="Home"){
    navigate('/Admin/Dashboard')
  }
  else if(value==="Employees"){
     navigate('/Admin/EmployeeData')
  }
  else if(value==="Project")
  {
      navigate('/Admin/Project')
  }
  else if(value==="Assign Role"){
      navigate('/Admin/AssignRole')
  }
  else if(value==="Assign Salary"){
      navigate('/Admin/AssignSalary')
  }
  else if(value==='LogOut'){
    localStorage.clear();
    navigate('/Signin')
  }
  

}
  return (
     <div className='Sidebar'>
              <div className='sidebarElement' onClick={(e)=>{sideBar(e,"Home")}}><FaHome size={32}/><br></br><span>Home</span></div>
              <div className='sidebarElement' onClick={(e)=>{sideBar(e,"Employees")}}><IoMdPersonAdd size={32}/><br />Employees</div>
              <div className='sidebarElement' onClick={(e)=>{sideBar(e,"Project")}}><FaFileAlt size={32} /><br />Project</div>
              <div className='sidebarElement' onClick={(e)=>{sideBar(e,"Assign Role")}}><IoPersonAdd size={32}/><br/>Assign Role</div>
              <div className='sidebarElement' onClick={(e)=>{sideBar(e,"Assign Salary")}}><FaMoneyCheckAlt size={32}/><br/>Assign Salary</div>
              <div className='sidebarElement' onClick={(e)=>{sideBar(e,"LogOut")}}><IoIosLogOut size={32}/><br/>LogOut </div>
               </div>
  )
}

export default SideBar