import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Dialog from './components/Dialog.jsx';
import TodoDetail from './components/TodoDetail.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoEditorModal from './components/TodoEditorModal.jsx';
import TodoPagination from './components/TodoPagination.jsx';
import TodoList from './components/TodoList.jsx';
import {
  createTodo,
  deleteTodo,
  fetchStats,
  fetchTodos,
  toggleTodo,
  updateTodo
} from './services/todoApi.js';

const initialFilters = {
  keyword: '',
  status: 'all',
  sort: 'newest',
  size: 5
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
  const [stats, setStats] = useState({ total: null, active: null, completed: null });
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const [bannerDismissed, setBannerDismissed] = useState(() => localStorage.getItem('renderBannerDismissed') === '1');
  const [debouncedKeyword, setDebouncedKeyword] = useState('');
  const searchRef = useRef(null);
  const shortcutState = useRef({});
  shortcutState.current = { modalOpen: editor.open || Boolean(dialog.type) };

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedKeyword(filters.keyword), 300);
    return () => clearTimeout(timer);
  }, [filters.keyword]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    loadTodos(page);
  }, [debouncedKeyword, filters.status, filters.sort, filters.size, page]);

  useEffect(() => {
    if (!error) {
      return undefined;
    }
    const timer = setTimeout(() => setError(''), 6000);
    return () => clearTimeout(timer);
  }, [error]);

  useEffect(() => {
    function onKeyDown(event) {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
      if (typing || shortcutState.current.modalOpen || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      if (event.key === '/') {
        event.preventDefault();
        searchRef.current?.focus();
      } else if (event.key.toLowerCase() === 'n') {
        event.preventDefault();
        setEditor({ open: true, mode: 'add', todo: null });
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function dismissBanner() {
    localStorage.setItem('renderBannerDismissed', '1');
    setBannerDismissed(true);
  }

  async function refreshStats() {
    try {
      setStats(await fetchStats());
    } catch {
      /* thống kê là phụ, bỏ qua lỗi */
    }
  }

  async function loadTodos(currentPage = 0) {
    setLoading(true);
    setError('');

    try {
      const data = await fetchTodos({ ...filters, keyword: debouncedKeyword, page: currentPage });
      refreshStats();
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
    return err.response?.data?.message || 'Không thể hoàn tất yêu cầu. Vui lòng thử lại.';
  }

  return (
    <main className="app-bg">
      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <header className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-600 dark:text-brand-300">TodoList</p>
            <h1 className="text-3xl font-bold tracking-tight text-strong sm:text-4xl">Quản lý công việc</h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
              className="icon-btn h-11 w-11 bg-slate-100 dark:bg-slate-800"
              onClick={() => setDark((value) => !value)}
              type="button"
            >
              <span className="material-symbols-outlined">{dark ? 'light_mode' : 'dark_mode'}</span>
            </button>
            <button className="btn-primary" onClick={openAddEditor} type="button">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Thêm tác vụ mới
              <kbd className="hidden rounded border border-white/40 px-1.5 text-xs sm:inline">N</kbd>
            </button>
          </div>
        </header>

        {!bannerDismissed && (
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200" role="status">
            <span className="material-symbols-outlined text-[20px]">info</span>
            <p className="flex-1 leading-6">
              Server miễn phí trên Render sẽ tắt sau một thời gian không dùng. Hãy mở{' '}
              <a className="font-semibold underline" href="https://todo-list-test-0zmg.onrender.com/api/todos" target="_blank" rel="noreferrer">liên kết này</a>{' '}
              để khởi động nhanh hơn, hoặc chờ 30–60 giây.
            </p>
            <button aria-label="Đóng thông báo" className="icon-btn !h-7 !w-7" onClick={dismissBanner} type="button">
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 sm:gap-4" aria-label="Thống kê">
          {[
            { label: 'Tổng cộng', value: stats.total, icon: 'checklist', tone: 'text-brand-600 bg-brand-100 dark:bg-brand-500/15 dark:text-brand-300' },
            { label: 'Đang làm', value: stats.active, icon: 'pending_actions', tone: 'text-amber-600 bg-amber-100 dark:bg-amber-500/15 dark:text-amber-300' },
            { label: 'Hoàn thành', value: stats.completed, icon: 'task_alt', tone: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300' }
          ].map((item) => (
            <div key={item.label} className="card flex items-center gap-3 p-4">
              <span className={`hidden h-11 w-11 items-center justify-center rounded-2xl sm:flex ${item.tone}`}>
                <span className="material-symbols-outlined">{item.icon}</span>
              </span>
              <div>
                <p className="text-2xl font-bold text-strong">{item.value ?? '–'}</p>
                <p className="text-xs font-medium text-muted sm:text-sm">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        <TodoFilters filters={filters} onChange={handleFiltersChange} searchRef={searchRef} />

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
          <div className="flex flex-col gap-4">
            <section className="card overflow-hidden">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 px-5 py-4 dark:border-slate-700/60 sm:px-6">
                <div>
                  <h2 className="text-lg font-semibold text-strong">Danh sách công việc</h2>
                  <p className="text-sm text-muted">Chọn một công việc để xem chi tiết.</p>
                </div>
                <div className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-500/15 dark:text-brand-300">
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

      <AnimatePresence>
        {error && (
          <motion.div
            key="toast"
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-rose-600 px-4 py-3 text-sm font-medium text-white shadow-xl"
            exit={{ opacity: 0, y: 12 }}
            initial={{ opacity: 0, y: 12 }}
            role="alert"
          >
            {error}
            <button aria-label="Đóng" onClick={() => setError('')} type="button">
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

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
