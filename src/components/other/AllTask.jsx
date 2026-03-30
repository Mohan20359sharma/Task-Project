import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
    const authData = useContext(AuthContext);
    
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
            {authData.employees.map(function(elem,idx){
            return <div>
                <div key={idx} className='border-2 border-emerald-500 py-2 px-4 mb-5 flex justify-between rounded'>
                <h2 className='text-lg w-1/5 '>{elem.firstName}</h2>
                <h3 className='text-lg w-1/5 text-blue-600'>{elem.taskCounts.newTask}</h3>
                <h5 className='text-lg w-1/5 text-yellow-400'>{elem.taskCounts.active}</h5>
                <h5 className='text-lg w-1/5 text-white'>{elem.taskCounts.completed}</h5>
                <h5 className='text-lg w-1/5 text-red-600'>{elem.taskCounts.failed}</h5>
            </div>
            </div>
        })}
        </div>
        
        
    </div>
  )
}

export default AllTask