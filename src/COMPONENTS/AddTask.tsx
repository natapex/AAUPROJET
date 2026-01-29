import { useState } from "react"
import { useAppDispatch } from "../app/hooks"
import { addTask } from "../features/tasks/taskSlice"

const AddTask = () => {
  const [title, setTitle] = useState("")
  const [error, setError] = useState("")
  const dispatch = useAppDispatch()

  const handleAdd = () => {
    if (title.trim().length < 3) {
      setError("Task must be at least 3 characters")
      return
    }

    dispatch(addTask(title))
    setTitle("")
    setError("")
  }

  return (
    <div className="mb-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a new task"
        className="border p-2 w-full mb-2"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Task
      </button>
    </div>
  )
}

export default AddTask
