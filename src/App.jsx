
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add task
  const handleAdd = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  // Delete task
  const handleDelete = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">My To-Do App</h1>

      {/* Input Section */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter a task..."
          className="p-2 border border-gray-400 rounded-lg"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <ul className="w-full max-w-md">
        {tasks.map((t, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-white shadow p-2 mb-2 rounded-lg"
          >
            <span>{t}</span>
            <button
              onClick={() => handleDelete(index)}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
