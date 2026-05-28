import React, { useEffect, useState } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import axios from 'axios'
// import TaskCard from '../other/TaskCard'


const EmployeeDashboard = (props) => {
  // console.log(props.user.id)
  const [tasks,setTasks]=useState([])
  // const [accept,setAccept]=useState(0);
  // const [fail,setFail]=useState(0);
  // const [complete,setComplete]=useState(0);
  useEffect(()=>{
    fetchTasks();
    // fetchAccept;
    // fetchComplete;
    // fetchFail
  },[])
  const fetchTasks=async()=>{
    try{
      const res=await axios.get(
        `${import.meta.env.VITE_API_URL}/api/create/tasks/${props.user.id}`
      )
      setTasks(res.data.tasks)
    }catch(err){
      console.log(err);
    }
  }
 const fetchAccept=async(id)=>{
  console.log(id);
  try{
    const res=await axios.patch(
      `${import.meta.env.VITE_API_URL}/api/create/accept/${id}`
    )
    console.log(res.data);
    fetchTasks()
  }catch(err){
    console.log(err);
  }
 }

 const fetchFail=async()=>{
  try{
    const res=await axios.patch(
      `${import.meta.env.VITE_API_URL}/api/fail/accept/${props.user.id}`
    )
  }catch(err){
    console.log(err);
  }
 }

 const fetchComplete=async()=>{
  try{
    const res=await axios.patch(
      `${import.meta.env.VITE_API_URL}/api/create/complete/${props.user.id}`
    )
  }catch(err){
    console.log(err);
  }
 }


  return (
    <div className='p-10 bg-[#1C1C1C] h-100%'>
        <Header  user={props.user}/>
        <TaskListNumbers data={tasks}/>
        <TaskList data={tasks} 
        onAccept={fetchAccept}
        onComplete={fetchComplete}
        onFail={fetchFail}/> 
        {/* <TaskCard data={tasks}/> */}
    </div>
  )
}

export default EmployeeDashboard