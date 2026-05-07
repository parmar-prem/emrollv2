import { useState } from 'react';
import Icon from './Icon';

const SimpleSelect = ({ label, value, options, onChange }) => {
  const [open, setOpen] = useState(false);
  const isDefault = value && (value === 'All' || value.startsWith('All '));
  const display = isDefault ? label : `${label}: ${value}`;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-2 h-9 pl-4 pr-3 rounded-[30px] border text-[13px] transition-colors ${
          isDefault
            ? 'border-hairline text-slate-mid hover:border-near hover:text-near'
            : 'border-near text-near bg-stone/30'
        }`}
      >
        <span>{display}</span>
        <Icon name="chevron-right" className="w-3 h-3 rotate-90" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-11 w-56 rounded-xl border border-border bg-white py-1.5 z-50 shadow-sm max-h-60 overflow-y-auto nice-scroll">
            {options.map((o) => (
              <button
                key={o}
                onClick={() => { onChange(o); setOpen(false); }}
                className={`block w-full text-left px-4 py-2 text-[13px] ${
                  value === o ? 'text-near bg-stone/50' : 'text-ink hover:bg-stone/40'
                }`}
              >
                {o}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default SimpleSelect;
