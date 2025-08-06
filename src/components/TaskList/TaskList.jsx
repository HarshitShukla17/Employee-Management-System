import React from 'react'
import ActiveTask from './ActiveTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';

const Tasklist = ({data}) => {
  // const options={day:"numeric", month:"short", year:"numeric"};
  // const date=new Date();
  return (
    <div id="tasklist" className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap py-5 mt-10 rounded-xl'>
      
      {data.tasks.map((task) => {
        if (task.new) {
          return <NewTask key={`${data.id}-${task.title}`} task={task}/>;
        } else if (task.active) {
          return <ActiveTask key={`${data.id}-${task.title}`} task={task} />;
        } else if (task.completed) {
          return <CompleteTask key={`${data.id}-${task.title}`} task={task}/>;
        } else if (task.failed) {
          return <FailedTask key={`${data.id}-${task.title}`} task={task} />;
        }
      })}
    </div>
  )
}

export default Tasklist
