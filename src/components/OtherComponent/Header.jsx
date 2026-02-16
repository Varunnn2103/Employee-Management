import React, { useContext, useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {
  // Directly derive the name from props. No useState or useEffect needed!
  const firstName = (props.data && props.data.firstName) ? props.data.firstName : 'Admin';

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '');
    props.changeUser('');
  };

  return <div className='flex items-end justify-between p-6 bg-transparent'>
    {/* Greeting Section */}
    <h1 className='text-xl font-light text-gray-400 leading-tight'>
        Welcome back, <br /> 
        <span className='text-3xl font-semibold text-white tracking-tight'>
            {firstName} 
        </span> 
    </h1>

    {/* Logout Button */}
    <button 
        onClick={logOutUser}
        className='bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-6 py-2.5 rounded-md text-sm font-medium transition-all duration-300 border border-red-500/20 active:scale-95'
    >
        Log Out
    </button>
</div>
}
export default Header