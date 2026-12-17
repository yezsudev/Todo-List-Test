import React from 'react';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Dialog from './components/Dialog.jsx';
import TodoDetail from './components/TodoDetail.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoEditorModal from './components/TodoEditorModal.jsx';
import TodoPagination from './components/TodoPagination.jsx';
import TodoList from './components/TodoList.jsx';
import ProgressCard from './components/ProgressCard.jsx';
import QuickAdd from './components/QuickAdd.jsx';
import Sidebar from './components/Sidebar.jsx';
import {
  completeAllTodos,
  createTodo,
  deleteCompletedTodos,
  deleteTodo,
  fetchStats,
  fetchTodos,
  toggleTodo,
  updateTodo
} from './services/todoApi.js';

const initialFilters = {
  keyword: '',
  status: 'all',
  priority: 'all',
  overdue: false,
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

const headerDateFormatter = new Intl.DateTimeFormat('vi-VN', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  timeZone: 'Asia/Ho_Chi_Minh'
});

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
  }, [debouncedKeyword, filters.status, filters.priority, filters.overdue, filters.sort, filters.size, page]);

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

  async function confirmBulk() {
    const type = dialog.type;
    closeDialog();
    setError('');

    try {
      const activeFilters = { ...filters, keyword: debouncedKeyword };
      if (type === 'completeAll') {
        await completeAllTodos(activeFilters);
      } else {
        await deleteCompletedTodos(activeFilters);
      }
      setPage(0);
      await loadTodos(0);
    } catch (err) {
      setError(getErrorMessage(err));
    }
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

  async function handleQuickAdd(title) {
    setError('');

    try {
      const createdTodo = await createTodo({ title, description: '' });
      await loadTodos(page);
      setSelectedTodo(createdTodo);
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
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
    <main className="app-bg lg:flex">
      <Sidebar
        dark={dark}
        onStatusChange={(status) => handleFiltersChange({ ...filters, status })}
        onToggleDark={() => setDark((value) => !value)}
        stats={stats}
        status={filters.status}
      />

      <section className="flex min-w-0 flex-1 flex-col gap-5 px-5 pb-6 pt-6 sm:px-8 lg:px-11 lg:pt-9">
        <header className="flex flex-col gap-[17px]">
          <div className="flex items-center gap-4">
            <p className="flex-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              {headerDateFormatter.format(new Date())}
            </p>
            <p className="text-[11px] text-muted">Không gian cá nhân</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex-1 space-y-1">
              <h1 className="text-[28px] font-semibold leading-tight text-strong sm:text-[34px]">Công việc của tôi</h1>
              <p className="text-sm text-muted">Một ngày mới. Tập trung hơn một chút.</p>
            </div>
            <button className="btn-primary self-start sm:self-auto" onClick={openAddEditor} type="button">
              <span className="material-symbols-outlined text-[17px]">add</span>
              Thêm công việc
            </button>
          </div>
        </header>

        {!bannerDismissed && (
          <div className="flex items-start gap-3 rounded-xl bg-[#f5f1e3] px-4 py-3 text-xs text-[#8e7739] dark:bg-[#8e7739]/15 dark:text-[#d9c07c]" role="status">
            <span className="material-symbols-outlined text-[18px]">info</span>
            <p className="flex-1 leading-5">
              Server miễn phí trên Render sẽ tắt sau một thời gian không dùng. Hãy mở{' '}
              <a className="font-semibold underline" href="https://todo-list-test-0zmg.onrender.com/api/todos" target="_blank" rel="noreferrer">liên kết này</a>{' '}
              để khởi động nhanh hơn, hoặc chờ 30–60 giây.
            </p>
            <button aria-label="Đóng thông báo" className="icon-btn !h-6 !w-6" onClick={dismissBanner} type="button">
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        )}

        <ProgressCard completed={stats.completed} total={stats.total} />

        <TodoFilters filters={filters} onChange={handleFiltersChange} searchRef={searchRef} />

        <div className="-mt-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-muted">Áp dụng cho các công việc theo bộ lọc hiện tại:</span>
          <button className="btn-neutral !px-3 !py-1.5 !text-xs" onClick={() => setDialog({ type: 'completeAll', todo: null })} type="button">
            <span className="material-symbols-outlined text-[16px]">done_all</span>
            Hoàn thành tất cả
          </button>
          <button className="btn-neutral !px-3 !py-1.5 !text-xs hover:!text-[#a45c3f]" onClick={() => setDialog({ type: 'deleteCompleted', todo: null })} type="button">
            <span className="material-symbols-outlined text-[16px]">delete_sweep</span>
            Xóa việc đã xong
          </button>
        </div>

        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
          <div className="flex flex-col gap-4">
            <TodoList
              loading={loading}
              todos={todos}
              onDelete={handleDeleteRequest}
              onEdit={handleEditRequest}
              onSelect={handleSelectTodo}
              onToggle={handleToggle}
              quickAdd={<QuickAdd onAdd={handleQuickAdd} />}
              selectedTodoId={selectedTodo?.id ?? null}
            />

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

        <footer className="mt-auto flex items-end gap-4 pt-4 text-[11px]">
          <p className="flex-1 text-sage-light">Từng việc một. Bạn đang làm rất tốt.</p>
          <p className="text-muted">Còn {stats.active ?? '–'} công việc</p>
        </footer>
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
        confirmLabel="Hoàn thành tất cả"
        description="Mọi công việc chưa xong khớp với bộ lọc hiện tại (tìm kiếm, trạng thái, ưu tiên, quá hạn) sẽ được đánh dấu hoàn thành, kể cả ở các trang khác."
        open={dialog.type === 'completeAll'}
        title="Hoàn thành tất cả công việc đang lọc?"
        onCancel={closeDialog}
        onConfirm={confirmBulk}
      />

      <Dialog
        confirmLabel="Xóa việc đã xong"
        danger
        description="Mọi công việc đã hoàn thành khớp với bộ lọc hiện tại (tìm kiếm, trạng thái, ưu tiên, quá hạn) sẽ bị xóa vĩnh viễn, kể cả ở các trang khác."
        open={dialog.type === 'deleteCompleted'}
        title="Xóa các công việc đã hoàn thành?"
        onCancel={closeDialog}
        onConfirm={confirmBulk}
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
