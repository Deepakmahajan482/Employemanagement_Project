import React from 'react'
import { toast, Toaster } from 'react-hot-toast';
import HeaderSign from '../../Components/Header/headerSign'
import Footer from '../../Components/Footer/footer'
import SideBar from './SideBar'
import './AdminDashboard.css'
import {useState,useEffect} from 'react'
import Button from '../../Components/Button/button'

const AssignSalary = () => {
  const [Emp, setEmp] = useState([])
  const[Emplo,setEmplo]=useState([])
  const[Input,setInput]=useState(false)
  const[value,setValue]=useState()
      useEffect(() => {
     write()
      }, [])
    

    async function changingSalary(){ 
      toast((t) => (
    <div>
      <p>`Are you confirm to update salary to ${value}`</p>

      <button
        onClick={() => {
          deleteItem(id);   // API call
          toast.dismiss(t.id);
        }}
      >
        Yes
      </button>

      <button onClick={() => toast.dismiss(t.id)}>
        No
      </button>
    </div>
  ));
     const ans=confirm(`Are you confirm to update salary to ${value}`)
    if(ans){
      const response= await fetch('http://localhost:3000/admin/assign/salary',{
        method:'POST',
           
          headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        },
        body: JSON.stringify({ empId:Emplo.id, salary:value })
      });
      const result=await response.json();
    }
      write();
      setValue();
    

    }
     async function write(){
        const response=await fetch('http://localhost:3000/admin/get/salary',{
          method:'GET',
          headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        },
        })
        const data=await response.json();
       setEmp(data.details)
      }
     
  return (
    <div>
      <HeaderSign/>
      <div className='Admin'>
        <SideBar/>
     <div style={{width:'100%'}}>
      <div className="employeeUpper">
        <div>
        <span>Employees : {Emp.length}</span>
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
          <th>Salary</th>
          <th>Change Salary</th>
          
        </tr>
      </thead>
      <tbody>
            {Emp.map((emp) => (
    <tr key={emp.id}>
      <td>{emp.name}</td>
      <td>{emp.gmail}</td>
      <td>{emp.salary}</td>
      <td>{Emplo.id==emp.id?<><input type='number' value={value} onChange={(e)=>setValue(e.target.value) } placeholder='Enter the salary'/><Button  text='Save' onClick={()=>{changingSalary(); setEmplo([]);setInput(true)}}></Button></>:<Button  text='Change' onClick={()=>{setEmplo(emp);setInput(true)}}></Button>}</td>
    </tr>
  ))}
      </tbody>
    </table>
  </div>
  </div>
  </div>
  
      <Footer/>
    </div>
  )
}

export default AssignSalary