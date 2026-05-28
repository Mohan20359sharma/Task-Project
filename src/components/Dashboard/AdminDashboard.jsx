import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

const AdminDashboard = (props) => {
  // console.log(props.user.fullName);
  return (
    <div className='px-10 py-5'>
        <Header user={props.user}/>
        <CreateTask/>
        <AllTask/>
    </div>
  )
}

export default AdminDashboard