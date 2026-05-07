import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Icon from '../../components/ui/Icon';
import PillButton from '../../components/ui/PillButton';
import { UTILISATION_ROWS } from '../../data/dashboard';

const UtilisationTable = () => (
  <div className="rounded-2xl border border-border bg-white">
    <div className="flex items-end justify-between p-6 pb-4">
      <div>
        <div className="mono-label text-slate-muted mb-1">Last 4 weeks</div>
        <h3 className="text-[20px] heading-tight text-near">Employee Utilisation</h3>
      </div>
      <div className="flex items-center gap-2">
        <PillButton variant="outline" size="sm">
          <Icon name="filter" className="w-3.5 h-3.5" /> Filter
        </PillButton>
        <PillButton variant="outline" size="sm">
          <Icon name="download" className="w-3.5 h-3.5" /> Export
        </PillButton>
      </div>
    </div>
    <div className="grid grid-cols-[1.6fr_1fr_0.9fr_0.9fr_1.4fr_0.9fr] gap-4 px-6 py-3 border-y border-hairline">
      {['Employee', 'Department', 'Logged', 'Expected', 'Utilisation', 'Status'].map((h) => (
        <div key={h} className="mono-label text-slate-muted">{h}</div>
      ))}
    </div>
    {UTILISATION_ROWS.map((r) => {
      const pct = Math.round((r.logged / r.expected) * 100);
      const fill = r.status === 'Under' ? '#ff7759' : '#003c33';
      return (
        <div
          key={r.id}
          className="grid grid-cols-[1.6fr_1fr_0.9fr_0.9fr_1.4fr_0.9fr] gap-4 items-center px-6 py-3.5 border-b border-hairline last:border-b-0 hover:bg-stone/30"
        >
          <div className="flex items-center gap-2.5">
            <Avatar name={r.name} size={28} />
            <span className="text-[14px] text-ink">{r.name}</span>
          </div>
          <div className="text-[14px] text-slate-mid">{r.dept}</div>
          <div className="text-[14px] font-mono text-near">{r.logged}h</div>
          <div className="text-[14px] font-mono text-slate-mid">{r.expected}h</div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-stone rounded-full overflow-hidden relative">
              <div
                className="h-full rounded-full"
                style={{ width: `${Math.min(pct, 120) / 1.2}%`, background: fill }}
              />
              <div
                className="absolute top-0 bottom-0 w-px bg-hairline"
                style={{ left: `${100 / 1.2}%` }}
              />
            </div>
            <span className="text-[13px] font-mono text-near w-10 text-right">{pct}%</span>
          </div>
          <div>
            {r.status === 'On Track' && <Badge tone="green">On Track</Badge>}
            {r.status === 'Under'    && <Badge tone="coral" outline>Under</Badge>}
            {r.status === 'Over'     && <Badge tone="ink">Over</Badge>}
          </div>
        </div>
      );
    })}
  </div>
);

export default UtilisationTable;
