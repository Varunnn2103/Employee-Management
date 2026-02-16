import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {

    const [authData] = useContext(AuthContext)
    console.log(authData)

    return (
        <div className='bg-[#1C1C1C] p-5 mt-5 rounded-lg'>
            <div className='bg-amber-600 mb-2 py-2 px-4 flex justify-between rounded '>
                <h2 className='w-1/5'>Employee Name</h2>
                <h3 className='w-1/5'>New Task</h3>
                <h3 className='w-1/5'>Active Task</h3>
                <h3 className='w-1/5'>Completed</h3>
                <h3 className='w-1/5'>Failed</h3>
            </div>

            <div className='overflow-auto'>
                {authData.map(function (elem, idx) {
                    return <div key={idx} className='border-2 border-amber-400 mb-2 py-2 px-4 flex justify-between rounded '>
                        <h2 className='w-1/5'>{elem.firstName}</h2>
                        <h3 className='w-1/5'>{elem.taskCounts.newTask}</h3>
                        <h3 className='w-1/5'>{elem.taskCounts.active}</h3>
                        <h3 className='w-1/5'>{elem.taskCounts.completed}</h3>
                        <h3 className='w-1/5'>{elem.taskCounts.failed}</h3>
                    </div>
                })}
            </div>

        </div>
    )
}

export default AllTask