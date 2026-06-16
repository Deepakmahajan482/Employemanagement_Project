import React from 'react'
import { toast, Toaster } from 'react-hot-toast';
import HeaderSign from '../../Components/Header/headerSign'
import Footer from '../../Components/Footer/footer'
import SideBar from './SideBar'
import './AdminDashboard.css'
import ProjectCard from './ProjectCard'
import {useState,useEffect} from 'react'
import Input from '../../Components/Input/input'
import Button from '../../Components/Button/button'
const CreateProject = () => {
  const [Emp, setEmp] = useState([])
  const [Project, setProject] = useState('')
  const [Client, setClient] = useState('')
  const [Cost, setCost] = useState('');
  const [Manager, setManager] = useState('')
  const [Gmail, setGmail] = useState('')
  useEffect(() => {
    write()
  }, [])

  async function AddingProject(e){
    e.preventDefault();
 const response = await fetch('http://localhost:3000/admin/assign/project', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
  },
  body: JSON.stringify({
    // yahan apna data bhejo
     Project,
    Client,
    Cost,
   Manager,
   Gmail
  })
});
const ans=await response.json();
toast(ans.message, {});
write();
  }
  async function write(){
    const response=await fetch('http://localhost:3000/office/accounts',{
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
      <Toaster/>
      <HeaderSign/>
      <div>
      <div className='Admin'>
        <SideBar/>
        
        <div>
          <div className='createProject'>
          <Input value={Project} onChange={(e) => setProject(e.target.value)} type='text' placeholder='Enter the project name'/>
          <Input value={Client} onChange={(e) => setClient(e.target.value)} type='text' placeholder='Enter the client name'/>
          <Input value={Cost} onChange={(e) => setCost(e.target.value)} type='number' placeholder='Enter the Amount of the Project'/>
          <Input value={Manager} onChange={(e) => setManager(e.target.value)} type='text' placeholder='Enter the Manager name '/>
          <Input value={Gmail} onChange={(e) => setGmail(e.target.value)} type='email' placeholder='Enter  the Manager Gmail'/>
          <button className='buton' onClick={(e)=>{AddingProject(e)}}>Add</button>
        </div>
        <div className='projectList'>
          {Emp.map((emp)=>{
return(<>
           <ProjectCard fun={write} projectId={emp._id} projectName={emp.projectname} ClientName={emp.clientname} Manager={emp.managerName} Gmail={emp.managerGmail}/>
           </>
)
          })}
        </div>
        </div>
      </div>
      </div>
      <div>
     
      </div>
      <Footer/>
    </div>
  )
}

export default CreateProject