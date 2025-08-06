import React from 'react'
import Header from '../others/Header.jsx'
import TaskListNumbers from '../others/TaskListNumbers.jsx'
import Tasklist from '../TaskList/TaskList.jsx'

const EmployeeDashboard = (props) => {
  if (!props.data) {
    return <div>Loading...</div>;
  }
  console.log(props.data);
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
        <Header changeUser={props.changeUser} data={props.data}/>
        <TaskListNumbers changeUser={props.changeUser} data={props.data}/>
        <Tasklist changeUser={props.changeUser} data={props.data}/>
    </div>
  )
}

export default EmployeeDashboard
