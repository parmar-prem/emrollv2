import TypeBadge from '../../components/ui/TypeBadge';
import ProjectStatusPill from '../../components/ui/ProjectStatusPill';
import { CLIENT_PROJECTS_FOR_PROFILE } from '../../data/clients';

const ProfileProjectsTab = () => (
  <div>
    <div className="flex items-end justify-between mb-2">
      <h2 className="text-[20px] heading-tight text-near">Projects</h2>
      <a href="#" className="ulink text-[13px] text-near">Add Project</a>
    </div>
    <div>
      {CLIENT_PROJECTS_FOR_PROFILE.map((p) => (
        <div
          key={p.id}
          className="grid grid-cols-[2.2fr_0.7fr_0.9fr_1.4fr_0.7fr_auto] gap-4 items-center py-4 border-b border-hairline"
        >
          <div className="text-[16px] text-near">{p.name}</div>
          <div><TypeBadge type={p.type} /></div>
          <div><ProjectStatusPill status={p.status} /></div>
          <div className="text-[12px] text-slate-mid font-mono">{p.start} → {p.end}</div>
          <div className="text-[12px] text-slate-muted">{p.team} members</div>
          <a href="#" className="ulink text-[13px] text-near">View Project →</a>
        </div>
      ))}
    </div>
  </div>
);

export default ProfileProjectsTab;
