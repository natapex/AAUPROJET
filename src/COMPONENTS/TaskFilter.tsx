import React from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { setFilter } from "../features/tasks/taskSlice"

const TaskFilter = () => {
  const dispatch = useAppDispatch()
  const filter = useAppSelector((state) => state.tasks.filter)

  const filters: ("all" | "active" | "completed")[] = ["all", "active", "completed"]

  return (
    <div className="flex justify-center mb-4">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={`mx-1 px-3 py-1 rounded border ${
            filter === f ? "bg-blue-500 text-white" : "bg-white text-gray-700"
          }`}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  )
}

export default TaskFilter
