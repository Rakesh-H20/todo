import React from "react";

export default function TodoList({ todos = [], onToggle, onDelete }) {
  if (!todos.length) return <p>No todos yet — add one!</p>;
  return (
    <ul style={{listStyle:"none", padding:0}}>
      {todos.map(todo => (
        <li key={todo.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:8, borderBottom:"1px solid #eee"}}>
          <div>
            <input type="checkbox" checked={todo.completed} onChange={()=>onToggle(todo)} />
            <span style={{marginLeft:8, textDecoration: todo.completed ? "line-through" : "none"}}>{todo.title}</span>
          </div>
          <div>
            <button onClick={()=>onDelete(todo.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
