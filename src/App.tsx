import AddTask from "./components/AddTask"
import TaskList from "./components/TaskList"
import TaskFilter from "./components/TaskFilter"

function App() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Task Manager</h1>

      <div className="max-w-md mx-auto bg-white p-4 rounded shadow">
        <AddTask />
        <TaskFilter />
        <TaskList />
      </div>
    </div>
  )
}

export default App
