import React from 'react'
import './input.css'
const Input = ({id,type,placeholder,value,onChange}) => {
  return (
    <input id={id} value={value} onChange={onChange} type={type} placeholder={placeholder} className='input'/>
  )
}

export default Input