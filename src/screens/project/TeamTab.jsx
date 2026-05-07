import Avatar from '../../components/ui/Avatar';

const TeamTab = ({ project }) => (
  <div>
    <div className="rounded-2xl border border-border bg-white overflow-hidden">
      {project.teamMembers.map((m) => (
        <div
          key={m.name}
          className="flex items-center gap-4 px-6 py-3.5 border-b border-hairline last:border-b-0"
        >
          <Avatar name={m.name} size={32} />
          <div className="flex-1 min-w-0">
            <div className="text-[14px] text-near truncate">{m.name}</div>
            <div className="mono-label text-slate-muted truncate">{m.role}</div>
          </div>
          <div className="text-[12px] font-mono text-slate-mid">
            {m.monthHours} hrs this month
          </div>
        </div>
      ))}
    </div>
    <div className="pt-4">
      <a href="#" className="ulink text-[13px] text-near">+ Add Employee to Project</a>
    </div>
  </div>
);

export default TeamTab;
