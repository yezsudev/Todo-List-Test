import React from 'react';
import { useEffect, useState } from 'react';
import Dialog from './components/Dialog.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoForm from './components/TodoForm.jsx';
import TodoPagination from './components/TodoPagination.jsx';
import TodoList from './components/TodoList.jsx';
import {
  createTodo,
  deleteTodo,
  fetchTodos,
  toggleTodo,
  updateTodo
} from './services/todoApi.js';

const initialFilters = {
  keyword: '',
  status: 'all'
};

function App() {
  const [todos, setTodos] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [editingTodo, setEditingTodo] = useState(null);
  const [dialog, setDialog] = useState({ type: null, todo: null });
  const [page, setPage] = useState(0);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 5,
    totalPages: 0,
    totalElements: 0,
    hasNext: false,
    hasPrevious: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTodos(page);
  }, [filters, page]);

  async function loadTodos(currentPage = 0) {
    setLoading(true);
    setError('');

    try {
      const data = await fetchTodos({ ...filters, page: currentPage });
      setTodos(data.items);
      setPagination({
        page: data.page,
        size: data.size,
        totalPages: data.totalPages,
        totalElements: data.totalElements,
        hasNext: data.hasNext,
        hasPrevious: data.hasPrevious
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  function handleFiltersChange(nextFilters) {
    setPage(0);
    setFilters(nextFilters);
  }

  function handlePageChange(nextPage) {
    setPage(nextPage);
  }

  function handleEditRequest(todo) {
    setEditingTodo(todo);
  }

  function handleDeleteRequest(todo) {
    setDialog({ type: 'delete', todo });
  }

  function handleCancelRequest() {
    setDialog({ type: 'discard', todo: editingTodo });
  }

  function closeDialog() {
    setDialog({ type: null, todo: null });
  }

  async function confirmDelete() {
    if (!dialog.todo) {
      closeDialog();
      return;
    }

    await handleDelete(dialog.todo.id);
    closeDialog();
  }

  function confirmDiscardChanges() {
    setEditingTodo(null);
    closeDialog();
  }

  async function handleSave(formData) {
    setError('');

    try {
      if (editingTodo) {
        await updateTodo(editingTodo.id, formData);
        setEditingTodo(null);
      } else {
        await createTodo(formData);
      }

      await loadTodos(page);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleDelete(id) {
    setError('');

    try {
      await deleteTodo(id);
      await loadTodos(page);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function handleToggle(id) {
    setError('');

    try {
      await toggleTodo(id);
      await loadTodos(page);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  function getErrorMessage(err) {
    return err.response?.data?.message || 'Unable to complete the request.';
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <section className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 sm:px-6 lg:px-8">
        <header className="rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Todo List</h1>
            <p className="text-sm text-slate-600">Keep track of work, one clear task at a time.</p>
          </div>
        </header>

        <TodoForm
          editingTodo={editingTodo}
          onCancel={confirmDiscardChanges}
          onCancelRequest={handleCancelRequest}
          onSave={handleSave}
        />

        <TodoFilters filters={filters} onChange={handleFiltersChange} />

        {error && <div className="alert">{error}</div>}

        <TodoList
          loading={loading}
          todos={todos}
          onDelete={handleDeleteRequest}
          onEdit={handleEditRequest}
          onToggle={handleToggle}
        />

        <TodoPagination
          currentPage={pagination.page}
          hasNext={pagination.hasNext}
          hasPrevious={pagination.hasPrevious}
          onPageChange={handlePageChange}
          totalPages={pagination.totalPages}
        />

        <Dialog
          cancelLabel="Cancel"
          confirmLabel="Delete todo"
          danger
          description="This action will permanently remove the todo. Continue?"
          open={dialog.type === 'delete' && Boolean(dialog.todo)}
          title={dialog.todo ? `Delete: ${dialog.todo.title}` : 'Delete todo'}
          onCancel={closeDialog}
          onConfirm={confirmDelete}
        />

        <Dialog
          cancelLabel="Keep editing"
          confirmLabel="Discard changes"
          danger
          description="You have unsaved changes. Do you want to discard them?"
          open={dialog.type === 'discard' && Boolean(dialog.todo)}
          title={dialog.todo ? `Discard changes for ${dialog.todo.title}?` : 'Discard changes?'}
          onCancel={closeDialog}
          onConfirm={confirmDiscardChanges}
        />
      </section>
    </main>
  );
}

export default App;
