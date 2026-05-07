import { useState } from 'react';
import Icon from './Icon';

const RowMenu = ({ actions }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
        className="w-8 h-8 grid place-items-center rounded-full hover:bg-stone text-slate-mid hover:text-near"
      >
        <Icon name="more" className="w-4 h-4" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-9 w-44 rounded-xl border border-border bg-white py-1.5 z-50 shadow-sm">
            {actions.map((a) => (
              <button
                key={a}
                onClick={() => setOpen(false)}
                className="block w-full text-left px-4 py-2 text-[13px] text-near hover:bg-stone/50"
              >
                {a}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default RowMenu;
