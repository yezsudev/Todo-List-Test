import React from 'react';
import { useEffect, useState } from 'react';
import Dialog from './components/Dialog.jsx';
import TodoDetail from './components/TodoDetail.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoEditorModal from './components/TodoEditorModal.jsx';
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

const dateTimeFormatter = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: 'Asia/Ho_Chi_Minh'
});

function formatDate(value) {
  if (!value) {
    return 'Không rõ thời gian';
  }

  return dateTimeFormatter.format(new Date(value));
}

function App() {
  const [todos, setTodos] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [editor, setEditor] = useState({ open: false, mode: 'add', todo: null });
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
      setSelectedTodo((currentSelected) => {
        if (currentSelected) {
          const refreshedTodo = data.items.find((item) => item.id === currentSelected.id);

          if (refreshedTodo) {
            return refreshedTodo;
          }
        }

        return data.items[0] ?? null;
      });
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
    setSelectedTodo(todo);
    setEditor({ open: true, mode: 'edit', todo });
  }

  function handleDeleteRequest(todo) {
    setDialog({ type: 'delete', todo });
  }

  function handleSelectTodo(todo) {
    setSelectedTodo(todo);
  }

  function openAddEditor() {
    setEditor({ open: true, mode: 'add', todo: null });
  }

  function closeEditor() {
    setEditor({ open: false, mode: 'add', todo: null });
  }

  function handleCancelRequest() {
    setDialog({ type: 'discard', todo: editor.todo ?? selectedTodo });
  }

  function closeDialog() {
    setDialog({ type: null, todo: null });
  }

  async function confirmDelete() {
    if (!dialog.todo) {
      closeDialog();
      return;
    }

    const deletedId = dialog.todo.id;
    await handleDelete(deletedId);
    closeDialog();
  }

  function confirmDiscardChanges() {
    closeEditor();
    closeDialog();
  }

  async function handleSave(formData) {
    setError('');

    try {
      if (editor.mode === 'edit' && editor.todo) {
        const updatedTodo = await updateTodo(editor.todo.id, formData);
        closeEditor();
        await loadTodos(page);
        setSelectedTodo(updatedTodo);
      } else {
        const createdTodo = await createTodo(formData);
        closeEditor();
        await loadTodos(page);
        setSelectedTodo(createdTodo);
      }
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
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.10),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(96,99,238,0.08),transparent_38%),linear-gradient(180deg,#f9f9ff_0%,#eef2ff_100%)] text-slate-900">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />
      </div>

      <section className="relative mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <header className="flex flex-col gap-4 rounded-[28px] border border-white/70 bg-white/70 p-6 shadow-[0_20px_60px_rgba(79,70,229,0.08)] backdrop-blur-2xl sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">TodoList</p>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Quản lý công việc</h1>
            <p className="max-w-2xl text-sm leading-6 text-red-600 sm:text-base">
              Vì render free nên sau một khoảng thời gian be sẽ tắt hãy vào link này <a href="https://todo-list-test-0zmg.onrender.com/api/todos" target="_blank" rel="noreferrer">https://todo-list-test-0zmg.onrender.com/api/todos</a> để khởi động be nhanh hơn. Hoặc chờ 30-60s để be khởi động.
            </p>
          </div>

          <button
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200"
            onClick={openAddEditor}
            type="button"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Thêm tác vụ mới
          </button>
        </header>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 shadow-sm">
            {error}
          </div>
        )}

        <TodoFilters filters={filters} onChange={handleFiltersChange} onAdd={openAddEditor} />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
          <div className="flex flex-col gap-4">
            <section className="overflow-hidden rounded-[28px] border border-white/70 bg-white/75 shadow-[0_18px_50px_rgba(79,70,229,0.08)] backdrop-blur-2xl">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Danh sách công việc</h2>
                  <p className="text-sm text-slate-500">Chọn một công việc để xem chi tiết ở bên phải.</p>
                </div>
                <div className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {pagination.totalElements} công việc
                </div>
              </div>

              <TodoList
                loading={loading}
                todos={todos}
                onDelete={handleDeleteRequest}
                onEdit={handleEditRequest}
                onSelect={handleSelectTodo}
                onToggle={handleToggle}
                selectedTodoId={selectedTodo?.id ?? null}
                formatDate={formatDate}
              />
            </section>

            <TodoPagination
              currentPage={pagination.page}
              hasNext={pagination.hasNext}
              hasPrevious={pagination.hasPrevious}
              onPageChange={handlePageChange}
              totalElements={pagination.totalElements}
              totalPages={pagination.totalPages}
              visibleCount={todos.length}
            />
          </div>

          <TodoDetail
            todo={selectedTodo}
            onAdd={openAddEditor}
            onDelete={handleDeleteRequest}
            onEdit={handleEditRequest}
            onToggle={handleToggle}
            formatDate={formatDate}
          />
        </div>
      </section>

      <TodoEditorModal
        mode={editor.mode}
        open={editor.open}
        todo={editor.todo}
        onClose={closeEditor}
        onRequestDiscard={handleCancelRequest}
        onSave={handleSave}
      />

      <Dialog
        cancelLabel="Hủy"
        confirmLabel="Xóa công việc"
        danger
        description="Hành động này sẽ xóa vĩnh viễn công việc khỏi danh sách. Bạn có chắc muốn tiếp tục?"
        open={dialog.type === 'delete' && Boolean(dialog.todo)}
        title={dialog.todo ? `Xóa: ${dialog.todo.title}` : 'Xóa công việc'}
        onCancel={closeDialog}
        onConfirm={confirmDelete}
      />

      <Dialog
        cancelLabel="Giữ lại"
        confirmLabel="Bỏ thay đổi"
        danger
        description="Bạn đang có thay đổi chưa lưu. Bạn có muốn bỏ các thay đổi này không?"
        open={dialog.type === 'discard' && Boolean(dialog.todo)}
        title={dialog.todo ? `Bỏ thay đổi cho ${dialog.todo.title}?` : 'Bỏ thay đổi?'}
        onCancel={closeDialog}
        onConfirm={confirmDiscardChanges}
      />
    </main>
  );
}

export default App;
