import { useState } from "react";
import TodoItem from "./TodoItem";

function App() {
  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState([]);

  const addTask = () => {
    if (task.trim()) {
      setTodoList([...todoList, task]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const newList = todoList.filter((_, i) => i !== index);
    setTodoList(newList);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>ToDo App</h2>

      <input
        type="text"
        value={task}
        placeholder="Enter task"
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Add
      </button>

      {
        todoList.length === 0 ? (
          <p>No tasks available</p>
        ) : (
          <ul>
            {todoList.map((t, index) => (
              <TodoItem
                key={index}
                task={t}
                onDelete={() => deleteTask(index)}
              />
            ))}
          </ul>
        )
      }
    </div>
  );
}

export default App;
