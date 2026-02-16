import React from 'react'
import Header from '../OtherComponent/Header'
import TaskList from '../OtherComponent/TaskList'
import TaskListNum from '../TaskList/TaskListNum'

const EmployeeDashboard = (props) => {

  return (
    <div>
        <div className='p-10 bg-[#1C1C1C] h-screen'>
            <Header changeUser={props.changeUser} data = {props.data}/>
            <TaskList data = {props.data}/>
            <TaskListNum data = {props.data}/>
        </div>
    </div>
  )
}

export default EmployeeDashboard