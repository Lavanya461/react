import { useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (taskName) => {
    const newTask = {
      id: Date.now(),
      text: taskName,
      createdAt: Date.now(),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  return (
    <div className="app">
      <div className="todo-card">
        <h1>📝 To-Do List With Timer</h1>

        <AddTask addTask={addTask} />

        <TaskList tasks={tasks} />
      </div>
    </div>
  );
}

export default App;