import React from 'react'

const Header = (props) => {
  const logOutUser =()=>{
    localStorage.setItem('loggedInUser','');
    // window.location.reload()
    // console.log(props.changeUser);
    props.changeUser('');
    
  }
  return (
    <div className='flex items-center justify-between '>
        <h1 className='text-xl '>Hello <br /><span className='text-2xl font-semibold'>firstName 👋</span></h1>
        <button onClick={logOutUser} className='bg-red-600 text-lg font-mediump px-2 py-2 rounded-2xl'>Log Out</button>
    </div>
  )
}

export default Header