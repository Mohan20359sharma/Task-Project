import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import AuthProvider, { AuthContext } from './context/AuthProvider'
import Register from './components/Auth/Register'
import{ BrowserRouter as Router, Routes, Route, BrowserRouter } from 'react-router-dom'

const App = () => {
  // const [user, setUser] = useState(null)
  // const [loggedInUserData, setLoggedInUserData] = useState(null)
  // const authData =useContext(AuthContext);
  // const [showLogin, setShowLogin] = useState(false)
 
  // useEffect(()=>{
  //   const loggedInUser =localStorage.getItem('loggedInUser');
  //   if(loggedInUser){
  //     const userData = JSON.parse(loggedInUser);
  //     setUser(userData.role);
  //     setLoggedInUserData(userData.data)
     
  //   }
  // },[])
  
  // const handleLogin=(email,password)=>{
  // if(email=='admin@me.com' && password=='123'){
  //   setUser('admin');
  //   localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
  // }
  // else if(authData){
  //   const employee = authData.employees.find((e)=>e.email===email && e.password===password)
  //   if (employee){
  //     setUser('employee')
  //     setLoggedInUserData(employee); 
  //     localStorage.setItem('loggedInUser',JSON.stringify({role:'employee',data:employee}))
  //   }
  // } 
  // else{
  //   alert("Invalid Credentials") 
  // }
  // }
  // return (
  //   <>
  //   {/* {!user ? <Login handleLogin={handleLogin } /> : ''}
  //   {user==='admin' ? <AdminDashboard changeUser={setUser}/> : user==='employee' ?<EmployeeDashboard changeUser={setUser} data={loggedInUserData}/>:null} */}
    
  //       <div>

  //           {
  //               showLogin
  //               ? <Login />
  //               : <Register />
  //           }

  //           {/* <button
  //               onClick={() => setShowLogin(!showLogin)}
  //           >

  //               {
  //                   showLogin
  //                   ? 'Create New Account'
  //                   : 'Already have an account? Login'
  //               }

  //           </button> */}

  //       </div>
  //       {/* <Login/> */}
  //       {/* <EmployeeDashboard/> */}
  //       {/* <AdminDashboard/> */}
  //   </>
  return(
  <>
    {/* <AuthProvider/> */}
    <Login/>
  </>
  )
}
export default App