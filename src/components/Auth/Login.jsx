import React, { useState } from 'react'

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const submit=(e)=>{
        e.preventDefault();
        handleLogin(email,password);
        setEmail("");
        setPassword("");
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className=' border-2 border-emerald-600'>
            <form onSubmit={(e)=>{
                submit(e)
            }} className='m-5 p-20 flex flex-col items-center justify-center'>
                <input value={email} onChange={(e)=>{setEmail(e.target.value)}} required className='bg-transparent text-white outline-none border-2 border-emerald-600 rounded-full px-5 py-3 placeholder:text-white' type="email" placeholder='Enter your email' />
                <input value={password} onChange={(e)=>{setPassword(e.target.value)}} required className='mt-5 bg-transparent text-white outline-none border-2 border-emerald-600 rounded-full px-5 py-3 placeholder:text-white' type="password" placeholder='Enter your Password' />
                <button className='bg-emerald-500 mt-5 text-white outline-none border-2 border-emerald-600 rounded-full px-5 py-3 placeholder:text-white'>Log in</button>
            </form>
        </div>
    </div>
  )
}

export default Login