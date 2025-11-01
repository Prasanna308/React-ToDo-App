function TodoItem({ task, onDelete }) {
  return (
    <li>
      {task}
      <button onClick={onDelete} style={{ marginLeft: "10px" }}>Delete</button>
    </li>
  );
}

export default TodoItem;
