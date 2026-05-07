import { useState } from 'react';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import PillButton from '../../components/ui/PillButton';
import { PENDING_APPROVALS } from '../../data/dashboard';

const PendingApprovals = () => {
  const [rows, setRows] = useState(PENDING_APPROVALS);
  const [resolving, setResolving] = useState({});

  const act = (id, decision) => {
    setResolving((r) => ({ ...r, [id]: decision }));
    setTimeout(() => {
      setRows((rs) => rs.filter((r) => r.id !== id));
      setResolving((r) => { const c = { ...r }; delete c[id]; return c; });
    }, 380);
  };

  return (
    <div className="rounded-2xl border border-border bg-white p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h3 className="text-[20px] heading-tight text-near">Pending Time Log Approvals</h3>
            <Badge tone="coral" outline>{rows.length} Logs</Badge>
          </div>
          <div className="mono-label text-slate-muted mt-1.5">
            Review &amp; sign off · last sync 2m ago
          </div>
        </div>
        <a href="#" className="ulink text-[13px] text-near">View all approvals</a>
      </div>

      <div className="grid grid-cols-[1.6fr_2fr_0.8fr_0.7fr_auto] gap-4 mono-label text-slate-muted pb-3 border-b border-hairline">
        <div>Employee</div>
        <div>Project</div>
        <div>Date</div>
        <div>Hours</div>
        <div className="text-right">Action</div>
      </div>

      {rows.length === 0 && (
        <div className="py-10 text-center">
          <div className="mono-label text-slate-muted mb-1">All clear</div>
          <div className="text-[14px] text-slate-mid">No time logs awaiting approval.</div>
        </div>
      )}

      {rows.map((r) => {
        const state = resolving[r.id];
        return (
          <div
            key={r.id}
            className="grid grid-cols-[1.6fr_2fr_0.8fr_0.7fr_auto] gap-4 items-center py-3.5 border-b border-hairline last:border-b-0 transition-opacity"
            style={{ opacity: state ? 0.4 : 1 }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Avatar name={r.employee} size={28} />
              <span className="text-[14px] text-ink truncate">{r.employee}</span>
            </div>
            <div className="text-[14px] text-ink truncate">{r.project}</div>
            <div className="text-[14px] text-slate-mid font-mono">{r.date}</div>
            <div className="text-[14px] text-near font-mono">{r.hours}</div>
            <div className="flex items-center gap-3 justify-end">
              {state ? (
                <span className="mono-label text-slate-mid">
                  {state === 'approved' ? '✓ Approved' : '✕ Rejected'}
                </span>
              ) : (
                <>
                  <button
                    onClick={() => act(r.id, 'rejected')}
                    className="ulink text-[13px] text-slate-mid hover:text-near"
                  >
                    Reject
                  </button>
                  <PillButton size="xs" variant="primary" onClick={() => act(r.id, 'approved')}>
                    Approve
                  </PillButton>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PendingApprovals;
