import React, { useContext } from 'react'

import { AuthContext } from '../../context/AuthProvider.jsx';


const AllTask = () => {

    const {userData}=useContext(AuthContext);
    const authData = userData;
    if (!authData) {  
        return <div>Loading...</div>;
    }

  return (
    <div  className='p-5 bg-[#1C1C1C] rounded mt-5 h-60 '>
        <div className='bg-red-400 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='w-1/5 font-bold'>Employee Name</h2>
            <h2 className='w-1/5 font-bold'>New Task</h2>
            <h2 className='w-1/5 font-bold'>Active Task</h2>
            <h2 className='w-1/5 font-bold'>Completed Task</h2>
            <h2 className='w-1/5 font-bold'>Failed Task</h2>
        </div>

        <div id="all-tasks" className='h-[80%] overflow-auto'>
            {authData?.employees&&authData.employees.map((emp)=>{
            return (<div key={emp.id} className='border-2 border-emerald-400 mb-2 py-2 px-4 flex justify-between rounded'>
            <h3 className='text-lg font-medium w-1/5 text-red-500'>{emp.firstName}</h3>
            <h3 className='text-lg font-medium w-1/5'>{emp.taskStats.newTask}</h3>
            <h3 className='text-lg font-medium w-1/5'>{emp.taskStats.active}</h3>
            <h3 className='text-lg font-medium w-1/5'>{emp.taskStats.completed}</h3>
            <h3 className='text-lg font-medium w-1/5'>{emp.taskStats.failed}</h3>

            {/* setting up text color is remaining */}
        </div>)
        })}
        </div>
    </div>
  )
}

export default AllTask
