import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
});

/** Query params shared by the list and the bulk actions, so bulk actions follow the current filters. */
function filterParams(filters) {
  const params = {};

  if (filters.keyword?.trim()) {
    params.keyword = filters.keyword.trim();
  }

  if (filters.status && filters.status !== 'all') {
    params.status = filters.status === 'completed';
  }

  if (filters.priority && filters.priority !== 'all') {
    params.priority = filters.priority;
  }

  if (filters.overdue) {
    params.overdue = true;
  }

  return params;
}

export async function fetchTodos(filters) {
  const params = filterParams(filters);

  params.page = filters.page ?? 0;
  params.size = filters.size ?? 5;
  params.sort = filters.sort ?? 'newest';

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

export async function completeAllTodos(filters) {
  const response = await api.patch('/todos/complete-all', null, { params: filterParams(filters) });
  return response.data.affected;
}

export async function deleteCompletedTodos(filters) {
  const response = await api.delete('/todos/completed', { params: filterParams(filters) });
  return response.data.affected;
}

export async function fetchStats() {
  const count = async (status) => {
    const response = await api.get('/todos', { params: { status, page: 0, size: 1 } });
    return response.data.totalElements;
  };
  const [active, completed] = await Promise.all([count(false), count(true)]);
  return { active, completed, total: active + completed };
}
