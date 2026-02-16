import React from 'react'

const TaskList = ({data}) => {
    return <div className='flex flex-wrap lg:flex-nowrap mt-10 justify-between gap-5 px-10'>
    
    {/* New Task Card */}
    <div className='rounded-xl w-full lg:w-[25%] py-6 px-9 bg-rose-500 shadow-lg shadow-rose-500/20 transition-transform hover:scale-105 duration-300'>
        <h2 className='text-3xl font-bold text-white'>{data.taskCounts.newTask}</h2>
        <h3 className='text-xl font-semibold text-white/90 mt-1'>New Task</h3>
    </div>

    {/* Active Task Card */}
    <div className='rounded-xl w-full lg:w-[25%] py-6 px-9 bg-emerald-500 shadow-lg shadow-emerald-500/20 transition-transform hover:scale-105 duration-300'>
        <h2 className='text-3xl font-bold text-white'>{data.taskCounts.active}</h2>
        <h3 className='text-xl font-semibold text-white/90 mt-1'>Active Task</h3>
    </div>

    {/* Completed Task Card */}
    <div className='rounded-xl w-full lg:w-[25%] py-6 px-9 bg-amber-500 shadow-lg shadow-amber-500/20 transition-transform hover:scale-105 duration-300'>
        <h2 className='text-3xl font-bold text-white'>{data.taskCounts.completed}</h2>
        <h3 className='text-xl font-semibold text-white/90 mt-1'>Completed Task</h3>
    </div>

    {/* Failed Task Card */}
    <div className='rounded-xl w-full lg:w-[25%] py-6 px-9 bg-sky-500 shadow-lg shadow-sky-500/20 transition-transform hover:scale-105 duration-300'>
        <h2 className='text-3xl font-bold text-white'>{data.taskCounts.failed}</h2>
        <h3 className='text-xl font-semibold text-white/90 mt-1'>Failed Task</h3>
    </div>

</div>
}

export default TaskList