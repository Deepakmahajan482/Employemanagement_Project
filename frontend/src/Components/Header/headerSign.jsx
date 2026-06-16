import React from 'react'
import logo from '../../assets/logo.png'
import './headerSign.css'
import Button from '../Button/button'
const HeaderSign = () => {
  return (
    <div className='headerSign'>
      <div>
      <img src={logo} alt='logo' height={70} width={70}/>
      </div>
      <div className='heading'><span>EM SEWA</span></div>
      
    </div>
  )
}

export default HeaderSign