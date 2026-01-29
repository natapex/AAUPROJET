import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

export interface Task {
  id: number
  title: string
  completed: boolean
}

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
  return (await res.json()) as Task[]
})

interface TaskState {
  tasks: Task[]
  loading: boolean
  error: string
  filter: "all" | "active" | "completed"
}

const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: "",
  filter: "all",
}

export const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask(state, action) {
      state.tasks.push({ id: Date.now(), title: action.payload, completed: false })
    },
    toggleTask(state, action) {
      const t = state.tasks.find((t) => t.id === action.payload)
      if (t) t.completed = !t.completed
    },
    deleteTask(state, action) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload)
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true
        state.error = ""
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.tasks = action.payload
        state.loading = false
      })
      .addCase(fetchTasks.rejected, (state) => {
        state.error = "Failed to fetch tasks"
        state.loading = false
      })
  },
})

export const { addTask, toggleTask, deleteTask, editTask, setFilter } = taskSlice.actions
export default taskSlice.reducer
