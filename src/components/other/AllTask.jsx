import React, { useContext, useEffect, useState } from 'react'
// import { AuthContext } from '../../context/AuthProvider'
import axios from 'axios';

const AllTask = () => {
    // const authData = useContext(AuthContext);
    const [tasks,setTasks]=useState([]);
    useEffect(()=>{
        fetchTasks();
    },[]);
    const fetchTasks=async()=>{
        try{
            const res=await axios.get(`${import.meta.env.VITE_API_URL}/api/create/tasks`);
            // console.log(res.data.tasks);
            setTasks(res.data.tasks);
            
        }catch(error){
            console.log(error);
        }
    }
   
  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5 h-70'>
        <div className='bg-red-400 py-2 px-4 mb-5 flex justify-between rounded'>
            <h2 className='text-lg w-1/5'>Employee Name</h2>
            <h3 className='text-lg w-1/5'>New Task</h3>
            <h5 className='text-lg w-1/5'>Active Task</h5>
            <h5 className='text-lg w-1/5'>Completed</h5>
            <h5 className='text-lg w-1/5'>Failed</h5>
        </div>
        <div className='h-[80%]  overflow-auto'>
            {tasks.map((elem)=>{
             
             return(<div key={elem._id} className='border-2 border-emerald-500 py-2 px-4 mb-5 flex justify-between rounded'>
                <h2 className='text-lg w-1/5 '>{elem.assignTo?.fullName}</h2>
                <h3 className='text-lg w-1/5 text-blue-600'>{elem.newTask ? 1:0}</h3>
                <h5 className='text-lg w-1/5 text-yellow-400'>{elem.active ? 1:0}</h5>
                <h5 className='text-lg w-1/5 text-white'>{elem.completed ? 1:0}</h5>
                <h5 className='text-lg w-1/5 text-red-600'>{elem.failed ? 1:0}</h5>
            </div>
            )

        })}
        </div>
        
    </div>
  )
}

export default AllTask