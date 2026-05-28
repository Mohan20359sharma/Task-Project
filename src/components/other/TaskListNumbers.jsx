import React from 'react'

const TaskListNumbers = ({data}) => {
    const newTaskCount = data.filter(task => task.newTask).length

  const completedCount = data.filter(task => task.completed).length

  const activeCount = data.filter(task => task.active).length

  const failedCount = data.filter(task => task.failed).length

//   console.log(failedCount);
  
    
  return (
    
    <div className='mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
        <div className='rounded-xl h-40 w-[45%] bg-red-400 py-8 px-10'>
            <h2 className='text-xl font-semibold'>{newTaskCount}</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='rounded-xl h-40 w-[45%] bg-blue-400 py-8 px-10'>
            <h2 className='text-xl font-semibold'>{completedCount}</h2>
            <h3 className='text-xl font-medium'>Complete Task</h3>
        </div>
        <div className='rounded-xl h-40 w-[45%] bg-green-400 py-8 px-10'>
            <h2 className='text-xl font-semibold'>{activeCount}</h2>
            <h3 className='text-xl font-medium'>Accepted Task</h3>
        </div>
        <div className='rounded-xl h-40 w-[45%] bg-yellow-400 py-8 px-10'>
            <h2 className='text-xl font-semibold'>{failedCount}</h2>
            <h3 className='text-xl font-medium'>Failed Task</h3>
        </div>
        
        
    </div>
  )
}

export default TaskListNumbers