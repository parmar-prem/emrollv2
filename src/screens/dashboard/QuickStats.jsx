import { QUICK_STATS } from '../../data/dashboard';

const QuickStats = () => (
  <div className="grid grid-cols-3 gap-4">
    {QUICK_STATS.map((s) => (
      <div
        key={s.key}
        className="rounded-lg p-5 flex items-center justify-between"
        style={{ background: '#f1f5ff', borderLeft: '3px solid #ff7759' }}
      >
        <div>
          <div className="mono-label text-slate-mid mb-1.5">{s.label}</div>
          <div className="flex items-baseline gap-2">
            <div className="text-[28px] display-tight text-near">{s.value}</div>
            <div className="text-[13px] text-slate-mid">{s.caption}</div>
          </div>
        </div>
        <a href="#" className="ulink text-[13px] text-near shrink-0">{s.cta}</a>
      </div>
    ))}
  </div>
);

export default QuickStats;
