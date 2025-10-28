import axios from "axios";

const API_BASE = process.env.REACT_APP_API_BASE || "/api";

export const fetchTodos = () => axios.get(`${API_BASE}/todos`).then(r => r.data);
export const createTodo = (title) => axios.post(`${API_BASE}/todos`, { title }).then(r => r.data);
export const updateTodo = (id, patch) => axios.put(`${API_BASE}/todos/${id}`, patch).then(r => r.data);
export const deleteTodo = (id) => axios.delete(`${API_BASE}/todos/${id}`).then(r => r.data);
