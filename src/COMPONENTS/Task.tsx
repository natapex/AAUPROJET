import React from "react"
import { useAppDispatch } from "../app/hooks"
import { toggleTask, deleteTask } from "../features/tasks/taskSlice"

interface TaskProps {
  task: {
    id: number
    title: string
    completed: boolean
  }
}

const Task = ({ task }: TaskProps) => {
  const dispatch = useAppDispatch()

  return (
    <div className="flex justify-between items-center border-b p-2">
      <div
        className={`cursor-pointer ${task.completed ? "line-through text-gray-400" : ""}`}
        onClick={() => dispatch(toggleTask(task.id))}
      >
        {task.title}
      </div>

      {!task.completed && (
        <button
          onClick={() => dispatch(deleteTask(task.id))}
          className="text-red-500 hover:underline"
        >
          Delete
        </button>
      )}
    </div>
  )
}

export default Task
