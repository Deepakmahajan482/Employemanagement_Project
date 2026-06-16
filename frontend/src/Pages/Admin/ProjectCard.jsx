import React from 'react'
import './ProjectCard.css'
import Button from '../../Components/Button/button'
const ProjectCard = ({fun,projectId,projectName,ClientName,Manager,Gmail}) => {
  async function deleteProject(projectId){
    const id=projectId;
   const response = await fetch(`http://localhost:3000/admin/delete/project/${id}`, {
  method: 'DELETE',
  headers: {
        'Content-Type':'application/json',
              'token':localStorage.getItem('token'),
              'role':localStorage.getItem('role')
        },
});
await fun();
  }
  return (
    <div className="projectCard">
      <div className='CardDesign'>
      <div id={projectId}>
      <span>Project Name :{projectName}</span>
      <p>Client Name : {ClientName}</p>
      <p>Manager Assigned : {Manager}</p>
      <p>Manager Gmail : {Gmail}</p>
        </div>
        <div className='cancel' onClick={()=>{deleteProject(projectId)}}>
      ❌
        </div>
      </div>

      {/* <select>
        <option>TO-DO</option>
        <option>PROGRESS</option>
        <option>WAITING</option>
        <option>COMPLETED</option>
      </select> */}
      </div>
  )
}

export default ProjectCard  