import React from 'react'
import './EmployeeSideBar.css'
const ProjectCard = ({ project }) => {
  console.log(project);

  return (
    <div className='ProjectCard'>
      <div><h1>Project Name : {project.projectname}</h1></div>
      <div><h3>Client Name : {project.clientname}</h3></div>
      <br/>
      <div>Manager Name: {project.managerName}</div>
      <div>Manager Gmail: {project.managerEmail}</div>
    </div>
  );
};

export default ProjectCard