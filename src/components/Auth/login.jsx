import React from 'react'
import { useState } from 'react';

const Login = ({handleLogin}) => {

  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const submitHandler=(e)=>{
    console.log("form submitted")
    e.preventDefault();
    handleLogin(email,password);
    setEmail("");
    setPassword("");
  }
  return (
    <div className='h-screen w-screen flex items-center justify-center'>
      <div className='border-3 border-emerald-600 p-20 rounded-xl'>
         <form 
           onSubmit={(e)=>{
            submitHandler(e)
           }}
         className="flex flex-col items-center justify-center">
           <input 
              className='text-black outline-none bg-transparent border-2 border-emerald-600 placeholder:text-gray-400 py-3 px-5 text-xl rounded-full'
              type="email"
              placeholder='Enter your Email'
              required
              value={email}
              onChange={(e)=>{
                setEmail(e.target.value)
              }}
              
            />
            <input
              required
              className='text-black outline-none bg-transparent border-2 border-emerald-600 placeholder:text-gray-400 py-3 mt-3 px-5 text-xl rounded-full'
              type="password"
              placeholder='Enter your Password'
              value={password}
              onChange={(e)=>{setPassword(e.target.value)}}
            />
            <button className='text-black outline-none  border-2 bg-emerald-600 placeholder:text-gray-400 py-2 mt-8 px-5  text-xl rounded-full  cursor-pointer hover:bg-blue-700 w-full'>
              Log in
            </button>
         </form>
      </div>
      
    </div>
  )
}

export default Login
