const statusMap = {
  Active:    { c: '#003c33', t: '#003c33' },
  Inactive:  { c: '#93939f', t: '#75758a' },
  'On Hold': { c: '#ff7759', t: '#ff7759' },
  Completed: { c: '#75758a', t: '#75758a' },
};

const StatusDot = ({ status }) => {
  const m = statusMap[status] || statusMap.Active;
  return (
    <span className="inline-flex items-center gap-1.5 text-[14px]" style={{ color: m.t }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: m.c }} />
      {status}
    </span>
  );
};

export default StatusDot;
