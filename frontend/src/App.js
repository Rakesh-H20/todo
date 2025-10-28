import React, { useEffect, useState } from "react";
import { fetchTodos, createTodo, updateTodo, deleteTodo } from "./api";
import TodoList from "./components/TodoList";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchTodos();
      setTodos(data);
    } catch (e) {
      console.error(e);
      alert("Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const newTodo = await createTodo(title);
      setTodos(prev => [newTodo, ...prev]);
      setTitle("");
    } catch (e) { console.error(e); alert("Failed to create"); }
  };

  const toggle = async (todo) => {
    try {
      const updated = await updateTodo(todo.id, { completed: !todo.completed });
      setTodos(prev => prev.map(t => t.id === todo.id ? updated : t));
    } catch(e) { console.error(e); }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this todo?")) return;
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch(e) { console.error(e); }
  };

  return (
    <div style={{maxWidth:800, margin:"2rem auto", padding:"1rem"}}>
      <h1>TaskFlow</h1>
      <form onSubmit={handleAdd} style={{display:"flex", gap:8}}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Add todo" style={{flex:1}} />
        <button type="submit">Add</button>
      </form>
      {loading ? <p>Loading...</p> : <TodoList todos={todos} onToggle={toggle} onDelete={remove} />}
    </div>
  );
}
