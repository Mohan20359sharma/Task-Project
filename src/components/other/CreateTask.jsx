import React, { useState,useEffect } from 'react'
import axios from 'axios'
    
const CreateTask = () => {
    const [title, settitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');
    const [assignTo, setassignTo] = useState('');
    const [category, setCategory] = useState('')
    // const [newTask, setNewTask] = useState({});


    // Employee data
    const [employees,setEmployees]=useState([]);

    // Get API
    useEffect(()=>{
        const fetchEmployees=async()=>{
            try{
                const res=await axios.get(`${import.meta.env.VITE_API_URL}/api/users/all`);
                
                setEmployees(res.data.users);
            }catch(err){
                console.log(err);
            }
        }
        fetchEmployees();
    },[])

    // Post API
    const submitHandler = async(e) =>{
        e.preventDefault();
        
        const taskData={
            title,
            description,
            assignTo,
            date,
            category,
           
        }

        try{
            console.log(taskData);
            console.log(taskData.assignTo)
            const res=await axios.post('http://localhost:3000/api/create/tasks',taskData);
            console.log(res.data);
            
            
            settitle('');
            setDescription('');
            setDate('');
            setassignTo('');
            setCategory('');
        }
        catch(error){
            console.log(error);
        }   
    }

  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
        <form onSubmit={(e)=>{
            submitHandler(e);
        }} className='flex items-start justify-between w-full'>
            <div className='w-1/2'>
                <div>
                    <h3 className='text-sm text-gray-300mb-0.5'>Task Title</h3>
                    <input value={title} onChange={(e)=>{
                        settitle(e.target.value);
                    }} type="text" className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' placeholder='Make a UI design' />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300mb-0.5'>Date</h3>
                    <input name='date' value={date} onChange={(e)=>{
                        setDate(e.target.value);
                    }} type="date" className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'/>
                </div>
                <div>
                    <h3 className='text-sm text-gray-300mb-0.5'>Asign to</h3>
                    <select
                        value={assignTo}
                        onChange={(e)=>{
                            setassignTo(e.target.value)
                        }}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400'
                    >

                        <option value="">
                            Select Employee
                        </option>

                        {
                            employees.map((emp)=>(
                                <option
                                    key={emp._id}
                                    value={emp._id}
                                    className='text-black bg-transparent'
                                >
                                    {emp.fullName}
                                </option>
                            ))
                        }

                    </select>
                    {/* <input value={assignTo} onChange={(e)=>{
                        setassignTo(e.target.value);
                    }} type="text" className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' placeholder='employee name' /> */}
                </div>
                <div>
                    <h3 className='text-sm text-gray-300mb-0.5'>Category</h3>
                    <input value={category} onChange={(e)=>{
                        setCategory(e.target.value);
                    }} type="text" className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' placeholder='design,dev,etc' />
                </div>
            </div>
            <div className='w-2/5 flex flex-col items-start'>
                <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                <textarea
                value={description} onChange={(e)=>{
                        setDescription(e.target.value);
                    }} className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' name="" id=""></textarea>
            <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
            </div>
        </form>
    </div>
  )
}

export default CreateTask