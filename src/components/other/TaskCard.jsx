import React from 'react'

const TaskCard = ({ data, onAccept, onComplete, onFail }) => {

  console.log(data._id);

  return (

    <div className="p-4 bg-gray-800 text-white rounded">

      <h2>{data.title}</h2>

      <p>{data.description}</p>

      {/* NEW TASK */}
      {data.newTask && (
        <button
          onClick={() => {onAccept(data._id)
            console.log("clicked")
          }}
          className="bg-blue-500 px-3 cursor-pointer py-1 rounded mt-2"
          
        >
          Accept Task
        </button>
      )}

      {/* ACTIVE TASK */}
      {data.active && (
        <div className="flex gap-2 mt-2">

          <button
            onClick={() => onComplete(data._id)}
            className="bg-green-500 px-3 py-1 rounded"
          >
            Complete
          </button>

          <button
            onClick={() => onFail(data._id)}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Fail
          </button>

        </div>
      )}

    </div>

  )
}

export default TaskCard