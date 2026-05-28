import React, { useState,useEffect } from 'react'
import Register from './Register.jsx'
import axios from 'axios'
import AdminDashboard from '../Dashboard/AdminDashboard.jsx';
import EmployeeDashboard from '../Dashboard/EmployeeDashboard.jsx';
const Login = () => {
    // console.log(import.meta.env.VITE_API_URL)
    
    const [register, setRegister] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loggedInUser, setLoggedInUser] = useState(null)
    
    
    useEffect(()=>{
        const storedUser=JSON.parse(
            localStorage.getItem("user")
        );
        if(storedUser){
            setLoggedInUser(storedUser);
        }
        },[])
    const submit=async(e)=>{
        e.preventDefault();
        // handleLogin(email,password);
        const loginData={
            email,
            password
        }
        try{
            const response=await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/login`,loginData)
            console.log("Login Response: ",response.data)
            // localStorage.setItem("token",response.data.token);
            localStorage.setItem("user",JSON.stringify(response.data.user));
            setLoggedInUser(response.data.user);
            setEmail("");
            setPassword("");
           
        }catch(err){
            console.log("Login Error: ",err)
            setError(err.response.data.message || "Something went wrong")
        }
    }

    if(loggedInUser?.role==="admin"){
        return <AdminDashboard user={loggedInUser}/>
    }
    if(loggedInUser?.role==="user"){
        return <EmployeeDashboard user={loggedInUser}/>
    }

  return (
    <>
    {
        register
        ? <Register />
        :<div className='flex h-screen w-screen items-center justify-center'>
        <div className=' border-2 border-emerald-600'>
            <p className='text-red-500 text-center'>
                {error}
            </p>
            <form onSubmit={(e)=>{
                submit(e)
            }} className='m-5 p-20 flex flex-col items-center justify-center'>
                <input value={email} onChange={(e)=>{setEmail(e.target.value)}} required className='bg-transparent text-white outline-none border-2 border-emerald-600 rounded-full px-5 py-3 placeholder:text-white' type="email" placeholder='Enter your email' />
                <input value={password} onChange={(e)=>{setPassword(e.target.value)}} required className='mt-5 bg-transparent text-white outline-none border-2 border-emerald-600 rounded-full px-5 py-3 placeholder:text-white' type="password" placeholder='Enter your Password' />
                <button className='bg-emerald-500 mt-5 text-white outline-none border-2 border-emerald-600 rounded-full px-5 py-3 placeholder:text-white'>Log in</button>
            </form>
            <div className="flex items-center justify-center gap-2 relative bottom-14">
                    <p>Create an account</p>
                <button onClick={() => setRegister(true)} className='text-emerald-400 cursor-pointer'>
                    Register
                </button>
            </div>
            
        </div>
    </div>
    }
    </>
  )
}

export default Login