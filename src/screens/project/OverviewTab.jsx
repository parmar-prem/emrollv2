import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Icon from '../../components/ui/Icon';
import PillButton from '../../components/ui/PillButton';

const OverviewTab = ({ project, type }) => (
  <div>
    <div className="grid grid-cols-3 gap-4 mb-8">
      <OverviewStat label="Total Approved Hours" value={`${project.stats.hours}h`} caption="across all members" />
      <OverviewStat label="Total Cost Generated"  value={project.stats.cost}         caption="logged this engagement" />
      <OverviewStat label="Active Team Members"   value={`${project.stats.activeMembers}`} caption="currently assigned" />
    </div>

    {type === 'Hourly' ? (
      <UtilisationSection project={project} />
    ) : (
      <CostBreakdownSection project={project} />
    )}
  </div>
);

const OverviewStat = ({ label, value, caption }) => (
  <div className="rounded-2xl border border-border bg-white p-5">
    <div className="mono-label text-slate-mid mb-2">{label}</div>
    <div className="text-[36px] display-tight text-near">{value}</div>
    <div className="text-[13px] text-slate-mid mt-1">{caption}</div>
  </div>
);

const UtilisationSection = ({ project }) => (
  <>
    <div className="flex items-end justify-between mb-3">
      <div>
        <div className="mono-label text-slate-muted mb-1">This engagement</div>
        <h2 className="text-[20px] heading-tight text-near">Employee Utilisation</h2>
      </div>
      <PillButton variant="outline" size="sm">
        <Icon name="download" className="w-3.5 h-3.5" /> Export
      </PillButton>
    </div>
    <div className="rounded-2xl border border-border bg-white overflow-hidden">
      <div className="grid grid-cols-[1.8fr_1fr_1fr_1.2fr_1.6fr_1fr] gap-4 px-6 py-3 border-b border-hairline bg-stone/30">
        {['Employee', 'Logged', 'Expected', 'Cost Generated', 'Utilisation', 'Status'].map((h) => (
          <div key={h} className="mono-label text-slate-muted">{h}</div>
        ))}
      </div>
      {project.utilisation.map((r) => {
        const pct = Math.round((r.logged / r.expected) * 100);
        const fill = r.status === 'Under' ? '#ff7759' : '#003c33';
        return (
          <div
            key={r.id}
            className="grid grid-cols-[1.8fr_1fr_1fr_1.2fr_1.6fr_1fr] gap-4 items-center px-6 py-3.5 border-b border-hairline last:border-b-0"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Avatar name={r.name} size={28} />
              <div className="text-[14px] text-near truncate">{r.name}</div>
            </div>
            <div className="text-[14px] text-near font-mono">{r.logged}h</div>
            <div className="text-[14px] text-slate-mid font-mono">{r.expected}h</div>
            <div className="text-[14px] text-near font-mono">{r.cost}</div>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-hairline rounded-full overflow-hidden relative">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${Math.min(pct, 120) / 1.2}%`, background: fill }}
                />
                <div
                  className="absolute top-0 bottom-0 w-px bg-slate-muted/40"
                  style={{ left: `${100 / 1.2}%` }}
                />
              </div>
              <span className="text-[12px] font-mono text-near w-9 text-right">{pct}%</span>
            </div>
            <div>
              {r.status === 'On Track' && (
                <span
                  className="inline-flex items-center h-[22px] px-2.5 rounded-full mono-label"
                  style={{ background: '#edfce9', color: '#003c33' }}
                >
                  On Track
                </span>
              )}
              {r.status === 'Under' && <Badge tone="coral" outline>Under</Badge>}
              {r.status === 'Over'  && <Badge tone="ink">Over</Badge>}
            </div>
          </div>
        );
      })}
    </div>
  </>
);

const CostBreakdownSection = ({ project }) => (
  <>
    <div className="mb-3">
      <div className="mono-label text-slate-muted mb-1">Budget tracking</div>
      <h2 className="text-[20px] heading-tight text-near">Cost Breakdown</h2>
    </div>
    <div className="rounded-2xl border border-border bg-white p-6">
      {project.verticals.map((v, i) => {
        const pct = Math.min(100, Math.round((v.spent / v.budget) * 100));
        const over = v.spent > v.budget;
        return (
          <div
            key={v.key}
            className={`py-4 ${i < project.verticals.length - 1 ? 'border-b border-hairline' : ''}`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="mono-label text-near">{v.label}</div>
              <div className="text-[13px] font-mono">
                <span className={over ? 'text-coral' : 'text-near'}>
                  ₹{(v.spent / 100000).toFixed(2)}L
                </span>
                <span className="text-slate-muted"> / ₹{(v.budget / 100000).toFixed(2)}L</span>
              </div>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${over ? 100 : pct}%`,
                  background: over ? '#ff7759' : '#003c33',
                }}
              />
            </div>
            {over && (
              <div className="text-[12px] mono-label text-coral mt-1.5">
                Over budget by ₹{((v.spent - v.budget) / 100000).toFixed(2)}L
              </div>
            )}
          </div>
        );
      })}
    </div>
  </>
);

export default OverviewTab;
