const Field = ({ label, children, full = false }) => (
  <div className={full ? 'col-span-2' : ''}>
    <div className="mono-label text-slate-mid mb-1.5">{label}</div>
    {children}
  </div>
);

export default Field;
