import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const CreateTask = () => {

    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

        setNewTask({ taskTitle, taskDescription, taskDate, category, active: false, newTask: true, failed: false, completed: false })

        const data = userData

        data.forEach(function (elem) {
            if (asignTo == elem.firstName) {
                elem.tasks.push(newTask)
                elem.taskCounts.newTask = elem.taskCounts.newTask + 1
            }
        })
        setUserData(data)
        console.log(data);

        setTaskTitle('')
        setCategory('')
        setAsignTo('')
        setTaskDate('')
        setTaskDescription('')

    }

    return (<div className='p-10 bg-[#1c1c1c] mt-5 rounded-xl shadow-2xl'>
    <form onSubmit={(e) => { submitHandler(e) }}
        className='flex flex-wrap w-full items-start justify-between'
    >
        {/* Left Section: Inputs */}
        <div className='w-full lg:w-1/2 flex flex-col gap-y-4'>
            <div className='w-full lg:w-[90%]'>
                <h3 className='text-sm font-medium text-gray-300 mb-1'>Task Title</h3>
                <input
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    className='text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border-[1px] border-gray-600 focus:border-emerald-500 transition-colors placeholder:text-gray-600' 
                    type="text" 
                    placeholder='Make a UI design'
                />
            </div>

            <div className='w-full lg:w-[90%]'>
                <h3 className='text-sm font-medium text-gray-300 mb-1'>Date</h3>
                <input
                    value={taskDate}
                    onChange={(e) => setTaskDate(e.target.value)}
                    className='text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border-[1px] border-gray-600 focus:border-emerald-500 transition-colors text-gray-300' 
                    type="date" 
                />
            </div>

            <div className='w-full lg:w-[90%]'>
                <h3 className='text-sm font-medium text-gray-300 mb-1'>Assign to</h3>
                <input
                    value={asignTo}
                    onChange={(e) => setAsignTo(e.target.value)}
                    className='text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border-[1px] border-gray-600 focus:border-emerald-500 transition-colors placeholder:text-gray-600' 
                    type="text" 
                    placeholder='employee name' 
                />
            </div>

            <div className='w-full lg:w-[90%]'>
                <h3 className='text-sm font-medium text-gray-300 mb-1'>Category</h3>
                <input
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className='text-sm py-2 px-3 w-full rounded-md outline-none bg-transparent border-[1px] border-gray-600 focus:border-emerald-500 transition-colors placeholder:text-gray-600' 
                    type="text" 
                    placeholder='design, dev, etc' 
                />
            </div>
        </div>

        {/* Right Section: Textarea & Button */}
        <div className='w-full lg:w-2/5 flex flex-col items-start mt-6 lg:mt-0'>
            <h3 className='text-sm font-medium text-gray-300 mb-1'>Description</h3>
            <textarea 
                value={taskDescription}
                onChange={(e) => setTaskDescription(e.target.value)} 
                className='w-full h-72 text-sm py-3 px-4 rounded-md outline-none bg-transparent border-[1px] border-gray-600 focus:border-emerald-500 transition-colors placeholder:text-gray-600' 
                placeholder='Detailed description of the task...'
            ></textarea>
            <button className='bg-emerald-500 font-semibold py-3 hover:bg-emerald-600 px-5 rounded-md text-sm mt-5 w-full transition-all active:scale-95 shadow-lg shadow-emerald-500/20'>
                Create Task
            </button>
        </div>
    </form>
</div>)
}

export default CreateTask