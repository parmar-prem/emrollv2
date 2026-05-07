const toneClasses = {
  ink:   { solid: 'bg-near text-white',       outline: 'border border-near text-near' },
  green: { solid: 'bg-green/10 text-green',   outline: 'border border-green text-green' },
  coral: { solid: 'bg-coral/15 text-coral',   outline: 'border border-coral text-coral' },
  blue:  { solid: 'bg-blue-wash text-action-blue', outline: 'border border-action-blue text-action-blue' },
  slate: { solid: 'bg-stone text-slate-mid',  outline: 'border border-hairline text-slate-mid' },
};

const Badge = ({ tone = 'ink', children, outline = false, className = '' }) => {
  const cls = toneClasses[tone] || toneClasses.ink;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 h-[22px] rounded-full mono-label ${outline ? cls.outline : cls.solid} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
