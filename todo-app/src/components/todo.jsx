import { useState } from "react";

function Todo() {
  const [tasks, setTasks] = useState([]);

  const [newTask, setNewTask] = useState("");

  const handleChange = (e) => {
    setNewTask(e.target.value);
  };

  const handleAdd = () => {
    if (newTask.trim() === "") return;

    const newItem = {
      id: Date.now(),
      text: newTask,
      completed: false, // ✅ checkbox state
    };

    setTasks((prevTasks) => [...prevTasks, newItem]);
    setNewTask("");
  };

  const handleDelete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== id)
    );
  };

  const handleCheck = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="container">
      <h1>To Do List</h1>

      {/* ENTER KEY + BUTTON SUPPORT */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAdd();
        }}
      >
        <div className="input-section">
          <input
            type="text"
            value={newTask}
            placeholder="Enter task"
            onChange={handleChange}
          />

          <button type="submit">Add</button>
        </div>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {/* ✅ CHECKBOX */}
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleCheck(task.id)}
            />

            {/* TASK TEXT */}
            <span
              style={{
                textDecoration: task.completed
                  ? "line-through"
                  : "none",
                marginLeft: "10px",
              }}
            >
              {task.text}
            </span>

            <button
              onClick={() => handleDelete(task.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;