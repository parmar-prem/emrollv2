import { useState } from 'react';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import PillButton from '../../components/ui/PillButton';
import SimpleSelect from '../../components/ui/SimpleSelect';

const TimeLogsTab = ({ project }) => {
  const [logs, setLogs] = useState(project.timeLogs);

  const act = (id, decision) => {
    setLogs((rs) => rs.map((r) => (r.id === id ? { ...r, status: decision } : r)));
  };

  const allEmployees = [...new Set(project.timeLogs.map((l) => l.who))];

  return (
    <div>
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <SimpleSelect label="Employee"   value="All Employees" options={['All Employees', ...allEmployees]} onChange={() => {}} />
        <SimpleSelect label="Date Range" value="Last 7 days"   options={['Last 7 days', 'Last 30 days', 'This month', 'All time']} onChange={() => {}} />
        <SimpleSelect label="Status"     value="All"           options={['All', 'Pending', 'Approved', 'Rejected']} onChange={() => {}} />
      </div>
      <div className="rounded-2xl border border-border bg-white overflow-hidden">
        <div className="grid grid-cols-[1.6fr_1fr_0.7fr_2.5fr_1fr_1.4fr] gap-4 px-6 py-3 border-b border-hairline bg-stone/30">
          {['Employee', 'Date', 'Hours', 'Description', 'Status', 'Action'].map((h, i) => (
            <div key={h} className={`mono-label text-slate-muted ${i === 5 ? 'text-right' : ''}`}>{h}</div>
          ))}
        </div>
        {logs.map((l) => (
          <div
            key={l.id}
            className="grid grid-cols-[1.6fr_1fr_0.7fr_2.5fr_1fr_1.4fr] gap-4 items-center px-6 py-3.5 border-b border-hairline last:border-b-0"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Avatar name={l.who} size={28} />
              <div className="text-[14px] text-near truncate">{l.who}</div>
            </div>
            <div className="text-[13px] text-slate-mid font-mono">{l.date}</div>
            <div className="text-[14px] text-near font-mono">{l.hours}</div>
            <div className="text-[13px] text-slate-mid truncate">{l.desc}</div>
            <div>
              {l.status === 'Pending'  && <Badge tone="coral" outline>Pending</Badge>}
              {l.status === 'Approved' && <Badge tone="green">Approved</Badge>}
              {l.status === 'Rejected' && <Badge tone="slate">Rejected</Badge>}
            </div>
            <div className="flex items-center gap-3 justify-end">
              {l.status === 'Pending' ? (
                <>
                  <button
                    onClick={() => act(l.id, 'Rejected')}
                    className="ulink text-[13px] text-slate-mid hover:text-near"
                  >
                    Reject
                  </button>
                  <PillButton size="xs" variant="primary" onClick={() => act(l.id, 'Approved')}>
                    Approve
                  </PillButton>
                </>
              ) : (
                <span className="mono-label text-slate-muted">— resolved</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimeLogsTab;
