import React, { useEffect } from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { fetchTasks } from "../features/tasks/taskSlice"
import Task from "./Task"

const TaskList = () => {
  const dispatch = useAppDispatch()
  const { tasks, loading, error, filter } = useAppSelector((state) => state.tasks)

  console.log("Redux state:", useAppSelector(state => state.tasks))


  useEffect(() => {
    dispatch(fetchTasks())
  }, [dispatch])

  const filteredTasks =
    filter === "active"
      ? tasks.filter((t) => !t.completed)
      : filter === "completed"
      ? tasks.filter((t) => t.completed)
      : tasks

  if (loading) return <p className="text-gray-500">Loading tasks...</p>
  if (error) return <p className="text-red-500">{error}</p>

  return (
    <div>
      {filteredTasks.length === 0 && <p className="text-gray-500">No tasks yet</p>}
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  )
}

export default TaskList
