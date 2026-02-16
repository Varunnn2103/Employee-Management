import React from 'react'
import Header from '../OtherComponent/Header'
import CreateTask from '../OtherComponent/CreateTask'
import AllTask from '../OtherComponent/AllTask'

const AdminDashBoard = (props) => {
    return (
        <div className='h-screen w-full p-10'>
            <Header changeUser={props.changeUser}/>  
            <CreateTask />
            <AllTask />
        </div>
    )
}


export default AdminDashBoard