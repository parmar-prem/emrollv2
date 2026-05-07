import { BURN_VS_PLAN } from '../../data/dashboard';

const BurnVsPlan = () => (
  <div className="rounded-2xl border border-border bg-white p-6">
    <div className="mono-label text-slate-muted mb-2">This week</div>
    <h3 className="text-[18px] heading-tight text-near mb-4">Burn vs. plan</h3>
    <div className="space-y-3">
      {BURN_VS_PLAN.map((row) => {
        const pct = Math.round((row.logged / row.target) * 100);
        return (
          <div key={row.label}>
            <div className="flex justify-between text-[13px] mb-1.5">
              <span className="text-ink">{row.label}</span>
              <span className="font-mono text-slate-mid">
                {row.logged}h / {row.target}h
              </span>
            </div>
            <div className="h-1.5 bg-stone rounded-full overflow-hidden">
              <div
                className="h-full bg-green rounded-full"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default BurnVsPlan;
