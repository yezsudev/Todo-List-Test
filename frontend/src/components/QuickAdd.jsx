import React, { useState } from 'react';

function QuickAdd({ onAdd }) {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const value = title.trim();
    if (!value || saving) {
      return;
    }
    setSaving(true);
    const ok = await onAdd(value);
    setSaving(false);
    if (ok) {
      setTitle('');
    }
  }

  return (
    <form className="flex items-center gap-[11px] py-[11px] pl-0.5" onSubmit={handleSubmit}>
      <span className="material-symbols-outlined text-[18px] text-sage-light">add</span>
      <input
        aria-label="Thêm nhanh công việc"
        className="min-w-0 flex-1 bg-transparent text-[13px] text-strong outline-none placeholder:text-sage-light"
        disabled={saving}
        maxLength={120}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Thêm công việc… (Enter để lưu)"
        value={title}
      />
      <kbd className="rounded border border-[#e7ebe5] px-1.5 text-[10px] text-sage-light dark:border-white/10">N</kbd>
    </form>
  );
}

export default QuickAdd;
