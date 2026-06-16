import React from 'react'
import logo from '../../assets/logo.png'
import './EmployeeHeader.css'
const EmployeeHeader = () => {
  return (
    <div className='Heading'>
      <div className='headerRightSide'>
        <img src={logo} alt='logo' height={70} width={70}/>
      
        <h2>DASHBOARD - EM SEWA </h2>
      </div>
      <div>
        <h2>Role : {localStorage.getItem('role')}</h2>
      </div>
    </div>
  )
}

export default EmployeeHeader