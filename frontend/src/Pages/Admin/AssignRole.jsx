import React from 'react'
import { toast, Toaster } from 'react-hot-toast';
import HeaderSign from '../../Components/Header/headerSign'
import Footer from '../../Components/Footer/footer'
import SideBar from './SideBar'
import './AdminDashboard.css'
import './Employees.css'
import './giveApproval.css'
import Button from '../../Components/Button/button'
import Input from '../../Components/Input/input'
import { faUser, faXmark, faUserPen } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 

import {useState,useEffect} from 'react'
const AssignRole = () => {
  const [showApproval,setshowApproval]=useState(false);
    const [Emp, setEmp] = useState([])
  const [currentEmp, setCurrentEmp] = useState(null);
    useEffect(() => {
   write()
    }, [])

   async function DeleteMember(id){
    const response=await fetch(`http://localhost:3000/office/deleteMemeber/${id}`,
      {method:'DELETE',
        headers:{
              'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
            }
          }
    )
    setshowApproval(false);

    write()

   }
    async function changeRole(id,role){
      if(role=="Manager"){
       
        const response=await fetch('http://localhost:3000/admin/assign/manager',
          {
            method:'POST',
            headers:{
              'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
            },
            body:JSON.stringify({empId:id})
          }
        )
        const ans=await response.json();
        
      
      }
     const response = await fetch('http://localhost:3000/admin/assign/role', {
        method: 'POST', // or 'PUT' depending on your backend routes
        headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        },
        body: JSON.stringify({ id, role })
      });
      const ans=await response.json();
     toast.success("Role successfully assigned!")
      write();
      setshowApproval(false);
    }
  
    function closing() {
    setshowApproval(false);
    setCurrentEmp(null);
  }
   async function write(){
      const response=await fetch('http://localhost:3000/office/members',{
        method:'GET',
        headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        }
      })
      const data=await response.json();
      const ans=data.details;
      setEmp(ans);
    }
  
  return (
    <div>
      <Toaster />
      <HeaderSign/>
      <div className='Admin'>
        <SideBar/>
        <div style={{width:'100%'}}>
      <div className="employeeUpper">
        <div>
        <span>Employees : {Emp.length} </span>
        </div>
  </div>
  <div>
    <input id='employeeSearch' type='text' placeholder='🔍 Search'/>
  </div>
  <div className='tableWrapper'>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Gmail</th>
          <th>Date</th>
          <th>Role</th>
        </tr>
      </thead>
      <tbody>
          {Emp.map((emp) => (
                  <tr key={emp._id}>
                    <td>
                      <div className="EmployeeName">
                      <div>
                      {emp.name}
                    </div>
<div className="role">{emp.role}</div>
</div>
                    </td>
                    <td>{emp.gmail}</td>
                    <td>{emp.date}</td>
                    <td className='icon'  onClick={() => {
    setCurrentEmp(emp);
    setshowApproval(true);
  }}><FontAwesomeIcon icon={faUserPen} /></td>
                  </tr>
                ))}
      </tbody>
    </table>
  </div>
  </div>
  </div>
  {showApproval && (
        <>
          <div
            className="overlay"
    onClick={()=>{closing()}}
          ></div>

          <div className="model">
            <div className='heading'>
              <div >
                <span>Set Role</span>
              </div>
              <div className='closing' onClick={()=>{closing()}} >
                ❌
              </div>
            </div>
          <div>
          <Button text='Admin' onClick={()=>changeRole(currentEmp.id, 'Admin')}/>
          <Button text='Finance' onClick={(e)=>changeRole(currentEmp.id, 'Finance')}/>
          <Button text='HR' onClick={(e)=>changeRole(currentEmp.id,'HR')}/>
          <Button text='Employee' onClick={(e)=>changeRole(currentEmp.id,'Employee')}/>
          <Button text='Manager' onClick={(e)=>changeRole(currentEmp.id,'Manager')}/>
            <Button text='Delete' onClick={(e)=>DeleteMember(currentEmp.id)}/>
      
          </div>
          </div>
        </>
      )}
      <Footer/>
    </div>
  )
}

export default AssignRole