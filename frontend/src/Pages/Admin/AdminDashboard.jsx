import React from 'react'
import EmployeeHeader from '../../Components/Header/EmployeeHeader'
import Footer from '../../Components/Footer/footer'
import './AdminDashboard.css'
import {useNavigate} from 'react-router-dom';
import Button from '../../Components/Button/button';
import SideBar from './SideBar';
import {useState,useEffect} from 'react'
const AdminDashboard = () => {
  const [Emp, setEmp] = useState([]);
 useEffect(() =>{
write();
 }, [])
 async function write(){
  const response=await fetch('http://localhost:3000/admin/get/Length',{
    method:'GET',
    headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        },
  })
  const ans=await response.json();
  setEmp(ans.details)
 }
  return (
    <div>
      <EmployeeHeader/>
      <div className='Admin'>
       <SideBar/>
      
        <div>
          <div className='AdminLogout'>
          <div>
           <h1 style={{paddingLeft:'20px'}}>Admin Dashboard</h1><br/>
          </div>
          </div>
          <div  className='boxContainer'> 
          <div className='box'>Total Employees : {Emp.emp} </div>
          <div className='box'>Total Projects : {Emp.project}</div>
          <div className='box'>Total Manager : {Emp.manager}</div>
          <div className='box'>Pending Approval : {Emp.pending}</div>
           </div>
           </div>
      </div>
      <Footer/>
    </div>
  )
}

export default AdminDashboard