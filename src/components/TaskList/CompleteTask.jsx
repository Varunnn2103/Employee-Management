import React from 'react'

const CompleteTask = ({data}) => {
  return (
            <div className='shrink-0 h-full w-75 p-5 bg-[#1c1c1c] border border-gray-800 rounded-2xl flex flex-col justify-between shadow-xl transition-all hover:border-emerald-500/50 group'>
    <div>
        <div className='flex justify-between items-center'>
            <span className='bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md'>
                {data.category}
            </span>
            <h4 className='text-sm text-gray-400 font-medium'>{data.taskDate}</h4>
        </div>
        
        <h2 className='mt-5 text-xl font-bold text-white group-hover:text-emerald-400 transition-colors'>
            {data.taskTitle}
        </h2>
        
        <p className='text-sm mt-3 text-gray-400 leading-relaxed line-clamp-3'>
            {data.taskDescription}
        </p>
    </div>

    <div className='mt-6'>
        <button className='w-full py-2.5 bg-emerald-500 hover:bg-emerald-600 text-black font-bold text-sm rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-emerald-500/10'>
            Mark as Completed
        </button>
    </div>
</div>
  )
}

export default CompleteTask