import React from 'react'
import { toast, Toaster } from 'react-hot-toast';
import Input from '../../Components/Input/input'
import Button from '../../Components/Button/button'
import Footer from '../../Components/Footer/footer'
import HeaderSign from '../../Components/Header/headerSign'
import '../Signin/Signin.css'
import {useState} from 'react';

const Signin = () => {
  const [name, setName] = useState('')
  const [gmail, setGmail] = useState('')
  const[password,setPassword]=useState('')
  const[contact,setContact]=useState('')
  async function Signup(e){
  
  e.preventDefault();
   const response=await fetch('http://localhost:3000/api/auth/signup',
    {
      method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name,
    gmail,
    password,
    contact
  })
 
}  )

const result=await response.json();

setName('');
setGmail('');
setPassword('');
setContact('');
toast(result.message);
}
  return (
    <div>
      <Toaster/>
      <HeaderSign/>
      <div className='container'>
        <h2>Sign Up to EM SEWA</h2>
        <Input value={name} onChange={(e) => setName(e.target.value)} type='text' placeholder='Enter your name'/><br />
        <Input value={gmail} onChange={(e) => setGmail(e.target.value)} type='email' placeholder='Enter your gmail'/><br/>
        <Input value={contact} onChange={(e) => setContact(e.target.value)} type='text' placeholder='Enter your contact' /><br />
        <Input value={password} onChange={(e) => setPassword(e.target.value)} type='password' placeholder='Enter your password' /><br />
        <Button text='SignUp' onClick={(e)=>Signup(e)}/><br />
        <span style={{ color: 'red' }} id='after-signup'></span>
        <span>Already have an account? <a href='/Signin'>Sign In</a></span>
      </div>
      <Footer/>
    </div>
  )
}

export default Signin