import React from 'react'

const NewTask = ({task}) => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl '>
        <div className='flex justify-between  '>
          <h3 className='bg-red-500 rounded-sm px-2 py-1 text-white font-semibold'>Category</h3>
          <h3 className='font-semibold'>{task.category}</h3>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{task.title}</h2>
        <p className=' mt-2 text-sm text-gray-300'>{task.description}</p>
        <div className='mt-5'>
            <button className='bg-green-500 text-white px-1 py-1 rounded-md w-full'>Accept Task</button>
        </div>
      </div>
  )
}

export default NewTask
