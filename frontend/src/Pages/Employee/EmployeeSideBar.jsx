import React from 'react'
import { CiHome } from "react-icons/ci";
import { IoPersonSharp } from "react-icons/io5";
import { TiFolderOpen } from "react-icons/ti";
import { IoMdTime } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { IoIosLogOut } from "react-icons/io";
import {useEffect} from 'react';
import {useState} from 'react';
const EmployeeSideBar = () => {
  const navigate=useNavigate();
  const [role, setRole] = useState("");
  useEffect(() => {
  setRole(localStorage.getItem('role'))
  }, [])
  
  function ChngeLocation(e,l){
    e.preventDefault();
   if(l=='Home'){
      navigate('/Employee')
   }
   else if(l=='Team'){
    navigate('/Employee/Team')
   }
   else if(l=='Projects'){
    navigate('/Employee/Projects')
  }
  else if(l=='Time'){
    navigate('/Employee/Punch')
  }
  else if (l=='Logout')
  {
    localStorage.clear();
    navigate('/signin')

  }
}
  return (
    <div className="SideBar">
        <div className='SideBarElement' onClick={(e)=>{ChngeLocation(e,"Home")}}>
          <CiHome size={32}  />
          Home
        </div>

       {role=='Manager' &&  <div className='SideBarElement' onClick={(e)=>{ChngeLocation(e,"Projects")}}>
          <TiFolderOpen size={32} />
          Projects
        </div>
}
        
        <div className='SideBarElement' onClick={(e)=>{ChngeLocation(e,"Logout")}}>
          <IoIosLogOut  size={32} />
          Logout
        </div>
        
    </div>
  )
}

export default EmployeeSideBar