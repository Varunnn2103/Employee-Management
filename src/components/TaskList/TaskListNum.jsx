import React from 'react'
import { AcceptTask } from './AcceptTask'
import NewTask from './NewTask'
import FailedTask from './FailedTask'
import CompleteTask from './CompleteTask'

const TaskListNum = ({ data }) => {
    return (
        <div
            id='tasklist'
            className='h-[55%] text-black font-bold flex overflow-x-auto items-center justify-start gap-5 flex-nowrap py-5 mt-10 w-full'>
            {data.tasks.map((elem, idx)=>{
            if(elem.active ){
                return <AcceptTask key={idx} data={elem}/>
            }
            if(elem.newTask){
                return <NewTask key={idx} data={elem}/>
            }
            if(elem.completed){
                return <CompleteTask key={idx} data={elem}/>
            }
            if(elem.failed){
                return <FailedTask key={idx} data={elem}/>
            }
    })}
        </div>
    )
}

export default TaskListNum