import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
  return (
    <div id='taskList' className='flex gap-5 flex-nowrap justify-start items-center overflow-auto h-[45%] w-full mt-10'>

      {data.tasks.map((task,idx)=>{
        if(task.active){
          return <AcceptTask key={idx} data={task}/>
        }
        if(task.newTask){
          return <NewTask key={idx} data={task}/>
        }
        if(task.completed){
          return <CompleteTask key={idx} data={task}/>
        }
        if(task.failed){
          return <FailedTask key={idx} data={task}/>
        }
      })}
        
    </div>
  )
}

export default TaskList