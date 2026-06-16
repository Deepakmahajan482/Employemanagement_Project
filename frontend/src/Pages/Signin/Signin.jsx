import React from 'react'
import Input from '../../Components/Input/input'
import { toast, Toaster } from 'react-hot-toast';
import Button from '../../Components/Button/button'
import Footer from '../../Components/Footer/footer'
import HeaderSign from '../../Components/Header/headerSign'
import { useState } from 'react';
import './Signin.css';
import { useNavigate } from 'react-router-dom';

const Signin = () => {
    const [gmail, setGmail] = useState('');
  const [password, setPassword] = useState('');
      const navigate = useNavigate();
async function sigining(e){

   e.preventDefault();
     const response = await fetch('http://localhost:3000/api/auth/signin', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    gmail,
    password
  })
});
const result=await response.json()

if(result.token){
  toast.success('Login Successfully')
if(result.role=='Admin'){
   navigate('/Admin/Dashboard');
   localStorage.setItem('token',result.token);
   localStorage.setItem('role',result.role);
}
else if(result.role!='Admin'){
  localStorage.setItem('token',result.token);
  localStorage.setItem('role',result.role);
  navigate('/Employee')
}
}
else{
 toast('Please enter the correct Id password')
}

setGmail('');
setPassword('');
}
  return (
    <div className='outerContainer'>

      <Toaster/>
      <HeaderSign/>
      <div className='container'>
        <h2>Sign in to EM SEWA</h2>
        <Input  value={gmail}
          onChange={(e) => setGmail(e.target.value)} type='text' placeholder='Enter your gmail' classe='inputSign'/><br />
        <Input   value={password}
          onChange={(e) => setPassword(e.target.value)} type='password' placeholder='Enter your password' classe='inputSign'/><br />
        
        <Button text='Signin' onClick={(e)=>{sigining(e)}}/><br />
        <span>Don't have an account? <a href='/Signup'>Sign Up</a></span>
      </div>
      <Footer/>
    </div>
  )
}

export default Signin