import React, { useState } from 'react'
import Login from './Login.jsx'
import axios from 'axios'
import AdminDashboard from '../Dashboard/AdminDashboard.jsx';
import EmployeeDashboard from '../Dashboard/EmployeeDashboard.jsx';

const Register = () => {

    const [isLogin, setIsLogin] = useState(false)

    const [fullName, setFullName] = useState("")
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loggedInUser, setLoggedInUser] = useState(null)

    const Submit = async(e) => {

        e.preventDefault()

        const registerUserData={
            fullName,
            username,
            email,
            password
        }
        try{
            const response= await axios.post(`${import.meta.env.VITE_API_URL}/api/auth/register`, registerUserData)
            console.log("Success REsponse: ",response);
            
            console.log(response.data)
            setLoggedInUser(response.data.user);
            // const role=response.data.user.role;
            
            setFullName(""),
            setUsername(""),
            setEmail(""),
            setPassword("")
        } catch (error) {
            setError(error.response.data.message || "Something went wrong");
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
            isLogin
            ? <Login/>
            :
            <div className='min-h-screen flex items-center justify-center bg-gray-900'>

                <div className='bg-gray-800 p-8 rounded-xl w-[350px]'>

                    <h1 className='text-3xl text-white font-bold mb-6 text-center'>
                        Create New Account
                    </h1>

                    <form
                        onSubmit={Submit}
                        className='flex flex-col gap-4'
                    >

                        <input
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            type="text"
                            placeholder='Enter Your Full Name'
                            required
                            className='p-3 rounded bg-gray-700 text-white outline-none'
                        />

                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            type="text"
                            placeholder='Enter Your Username'
                            required
                            className='p-3 rounded bg-gray-700 text-white outline-none'
                        />

                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            type="email"
                            placeholder='Enter Your Email'
                            required
                            className='p-3 rounded bg-gray-700 text-white outline-none'
                        />

                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            type="password"
                            placeholder='Enter Your Password'
                            required
                            className='p-3 rounded bg-gray-700 text-white outline-none'
                        />
                        <p className='text-red-500 text-center'>
                            {error}
                        </p>
                        <button
                            className='bg-emerald-500 hover:bg-emerald-600 py-3 rounded text-white cursor-pointer'
                        >
                            Register
                        </button>

                    </form>

                    <p className='text-gray-300 text-center mt-5'>

                        Already have an account?

                        <button
                            onClick={() => setIsLogin(true)}
                            className='text-emerald-400 ml-2 cursor-pointer'
                        >
                            Login
                        </button>

                    </p>

                </div>

            </div>
    }
    </>
    )
}

export default Register