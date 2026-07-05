import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'
});

export async function fetchTodos(filters) {
  const params = {};

  if (filters.keyword.trim()) {
    params.keyword = filters.keyword.trim();
  }

  if (filters.status !== 'all') {
    params.status = filters.status === 'completed';
  }

  params.page = filters.page ?? 0;
  params.size = 5;

  const response = await api.get('/todos', { params });
  return response.data;
}

export async function createTodo(todo) {
  const response = await api.post('/todos', todo);
  return response.data;
}

export async function updateTodo(id, todo) {
  const response = await api.put(`/todos/${id}`, todo);
  return response.data;
}

export async function deleteTodo(id) {
  await api.delete(`/todos/${id}`);
}

export async function toggleTodo(id) {
  const response = await api.patch(`/todos/${id}/toggle`);
  return response.data;
}
