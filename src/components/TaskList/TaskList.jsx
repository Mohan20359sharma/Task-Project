import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import DataCard from '../other/TaskCard';
import TaskCard from '../other/TaskCard';


const TaskList = ({data,onAccept,onComplete,onFail}) => {
  // console.log(data[0].title)
  return (
    <div className="flex flex-col gap-4">
      {
        data.map((data)=>{
          return <TaskCard
          data={data}
          onAccept={onAccept}
          onComplete={onComplete}
          onFail={onFail}
          />
        })
      }
    </div>
  )
}

export default TaskList

{/* <div id='taskList' className='flex gap-5 flex-nowrap justify-start items-center overflow-auto h-[45%] w-full mt-10'> */}

    //   {data.map((task,idx)=>{
    //     if(task.active){
    //       return <AcceptTask key={idx} data={task}/>
    //     }
    //     if(task.newTask){
    //       return <NewTask key={idx} data={task}/>
    //     }
    //     if(task.completed){
    //       return <CompleteTask key={idx} data={task}/>
    //     }
    //     if(task.failed){
    //       return <FailedTask key={idx} data={task}/>
    //     }
    //   })}
        
    // </div>