import React from 'react'

export const AcceptTask = ({data}) => {
    
    return (
        <div className='shrink-0 h-full w-75 bg-emerald-300 p-5 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 px-3 py-1 text-sm rounded-2xl'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>
                {data.taskDescription}
            </p>
            <div className='flex justify-between mt-4'>
                <button className='bg-green-400 rounded active:scale-x-96 text-sm py-1 px-2'>Mark as Completed</button>
                <button className='bg-red-400 rounded active:scale-x-95 text-sm py-1 px-2'>Mark as Failed</button>
            </div>
        </div>
    )
}
