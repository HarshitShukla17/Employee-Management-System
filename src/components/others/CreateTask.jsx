import React, { useState,  } from 'react'
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider.jsx';


const CreateTask = () => {
    const [taskTitle, setTaskTitle] = useState('');
    const [assignTo, setAssignTo] = useState('');
    const [date, setDate] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const {userData, setUserData} = useContext(AuthContext);
    const authData = userData;
    if (!authData) {
        return <div>Loading...</div>;
    }
    

    const submitHandler=(e)=>{
        e.preventDefault();
        if (!taskTitle || !assignTo || !date || !category || !description) {
            alert('Please fill all fields');
            return;
        }
        const newTask = {
            title: taskTitle,
            description,
            date,
            category,
            active: true,
            newTask: true,
            completed: false,
            failed: false
        };
        const updatedEmployees = authData.employees.map(emp => {
            if (emp.firstName === assignTo) {
                return {
                    ...emp,
                    tasks: [...(emp.tasks || []), newTask],
                    taskStats: {
                        ...emp.taskStats,
                        newTask: emp.taskStats.newTask + 1,
                        active: emp.taskStats.active + 1
                    }
                };
            }
            return emp;
        });
        
        setUserData({ 
        ...authData, 
        employees: updatedEmployees 
        });
        setTaskTitle('');
        setAssignTo('');
        setDate('');
        setCategory('');
        setDescription('');
        localStorage.setItem('employees', JSON.stringify(authData.employees));
        alert('Task added successfully');

    }

  return (
     <div className='p-5 bg-[#1C1C1C] rounded mt-7 '>
        <form onSubmit={(e)=>{submitHandler(e)}} className='flex flex-wrap items-start w-full justify-between'>
            <div className='w-1/2  '>
                <div className='mb-3'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                    <input type="text"
                    value={taskTitle}
                    onChange={(e)=>setTaskTitle(e.target.value)}
                    placeholder='Enter task title'
                    className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-white-300'
                     />
                </div>

                <div className='mb-3'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Assign To</h3>
                    <input type="text"
                    value={assignTo}
                    onChange={(e)=>setAssignTo(e.target.value)}
                    placeholder='Enter employee name'
                    className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-white-300'
                     />
                </div >
                <div className='mb-3'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                    <input type="date"
                    value={date}
                    onChange={(e)=>setDate(e.target.value)}
                    className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-white-300'
                    />
                </div>
                
                <div className='mb-3'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                    <input type="text"
                    value={category}
                    onChange={(e)=>setCategory(e.target.value)}
                    placeholder="Design,dev,etc"
                    className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-white-300'
                    />
                </div>
            </div>
            <div className='w-2/5'>
                <div className='mb-3 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea name="description" id="" cols="30" rows="10" placeholder='Enter task description'
                    className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-white-300'
                    value={description}
                    onChange={(e)=>setDescription(e.target.value)}
                    ></textarea>
                </div>
            
                <button className="bg-green-400  py-1 px-2 w-4/5 rounded-xl" type='submit'>Add Task</button>
            </div>

        </form>
      </div>
  )
}

export default CreateTask
