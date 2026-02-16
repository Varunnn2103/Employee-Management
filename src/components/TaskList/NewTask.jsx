import React from 'react'

const NewTask = ({data}) => {
    return (
        <div className='shrink-0 h-full w-75 bg-red-300 p-5 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 text-sm rounded-2xl'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='mt-4'>
                <button className='bg-blue-500 text-white active:scale-x-95 rounded px-3 py-1 text-sm'>Accept Task</button>
            </div>
        </div>
    )
}

export default NewTask