import React from 'react'

const CompleteTask = ({task}) => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-blue-400 rounded-xl'>
        <div className='flex justify-between  '>
          <h3 className='bg-red-500 rounded-sm px-2 py-1 text-white font-semibold'>{task.category}</h3>
          <h3 className='font-semibold'>{task.date}</h3>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{task.title}</h2>
        <p className=' mt-2 text-sm text-gray-300'>{task.description}</p>
        <div className='mt-5 flex '>
          <button className='bg-green-500 text-white px-1 py-1 rounded-md w-full'>Completed</button>
        </div>
      </div>
  )
}

export default CompleteTask
