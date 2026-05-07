import { useState } from 'react';
import Icon from '../components/ui/Icon';
import PillButton from '../components/ui/PillButton';
import Avatar from '../components/ui/Avatar';
import Badge from '../components/ui/Badge';
import TypeBadge from '../components/ui/TypeBadge';
import ProjectStatusPill from '../components/ui/ProjectStatusPill';
import OverviewTab from './project/OverviewTab';
import TimeLogsTab from './project/TimeLogsTab';
import InvoicesTab from './project/InvoicesTab';
import TeamTab from './project/TeamTab';

const TABS = ['Overview', 'Time Logs', 'Invoices', 'Team'];

const ProjectDetailScreen = ({ project, onBack, onEditProject, projectType }) => {
  const [tab, setTab] = useState('Overview');
  const type = projectType || project.type;

  return (
    <div>
      <div className="flex items-end justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-9 h-9 grid place-items-center rounded-full border border-hairline text-slate-mid hover:border-near hover:text-near"
          >
            <Icon name="chevron-left" className="w-4 h-4" />
          </button>
          <div>
            <div className="mono-label text-slate-muted mb-1.5">Project Detail</div>
            <h1 className="text-[40px] display-tight text-near">{project.name}</h1>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[300px_1fr] gap-8">
        <ProjectInfoCard project={project} type={type} onEditProject={onEditProject} />

        <div>
          <TabBar tabs={TABS} activeTab={tab} onTabChange={setTab} />
          {tab === 'Overview'  && <OverviewTab project={project} type={type} />}
          {tab === 'Time Logs' && <TimeLogsTab project={project} />}
          {tab === 'Invoices'  && <InvoicesTab project={project} />}
          {tab === 'Team'      && <TeamTab project={project} />}
        </div>
      </div>
    </div>
  );
};

const ProjectInfoCard = ({ project, type, onEditProject }) => (
  <div className="rounded-2xl border border-border p-6" style={{ background: '#eeece7' }}>
    <div className="text-[24px] heading-tight text-near">{project.name}</div>
    <a href="#" className="ulink text-[14px] text-slate-mid hover:text-near mt-1 inline-block">
      {project.client}
    </a>

    <div className="flex items-center gap-2 mt-3.5">
      <TypeBadge type={type} />
      <ProjectStatusPill status={project.status} />
    </div>

    <div className="mt-4 mono-label text-slate-mid">
      {project.start} <span className="text-slate-muted">→</span> {project.end}
    </div>

    <p className="mt-4 text-[14px] text-slate-mid leading-relaxed">{project.description}</p>

    <div className="mt-4">
      <div className="mono-label text-slate-mid mb-1">Currency</div>
      <span className="mono-label inline-flex items-center px-2 h-[22px] rounded-full border border-hairline text-near bg-white">
        {project.currency}
      </span>
    </div>

    <div className="my-5 border-t border-hairline" />

    {type === 'Hourly' ? (
      <HourlyRates rates={project.rates} />
    ) : (
      <CostVerticals verticals={project.verticals} />
    )}

    <div className="my-5 border-t border-hairline" />

    <PillButton
      variant="primary"
      size="md"
      className="w-full justify-center"
      onClick={onEditProject}
    >
      Edit Project
    </PillButton>
    <div className="text-center mt-3">
      <a href="#" className="ulink text-[13px] text-slate-mid hover:text-near">Archive Project</a>
    </div>
  </div>
);

const HourlyRates = ({ rates }) => (
  <div>
    <div className="mono-label text-slate-mid mb-3">Per-Employee Rates</div>
    <div>
      {rates.map((r) => (
        <div
          key={r.name}
          className="flex items-center gap-2.5 py-2.5 border-b border-hairline last:border-b-0"
        >
          <Avatar name={r.name} size={26} />
          <div className="flex-1 min-w-0">
            <div className="text-[13px] text-near truncate">{r.name}</div>
            <div className="mono-label text-slate-muted truncate">{r.role}</div>
          </div>
          <div className="text-[12px] font-mono text-near shrink-0">{r.rate}</div>
        </div>
      ))}
    </div>
  </div>
);

const CostVerticals = ({ verticals }) => (
  <div>
    <div className="mono-label text-slate-mid mb-3">Cost Verticals</div>
    <div>
      {verticals.map((v) => (
        <div
          key={v.key}
          className="flex items-center justify-between py-2.5 border-b border-hairline last:border-b-0"
        >
          <div className="mono-label text-near">{v.label}</div>
          <div className="text-[14px] text-near font-mono">
            ₹{(v.budget / 100000).toFixed(1)}L
          </div>
        </div>
      ))}
    </div>
  </div>
);

const TabBar = ({ tabs, activeTab, onTabChange }) => (
  <div className="flex items-center gap-7 border-b border-hairline mb-6">
    {tabs.map((t) => (
      <button
        key={t}
        onClick={() => onTabChange(t)}
        className={`relative pb-3 text-[14px] transition-colors ${
          activeTab === t ? 'text-near' : 'text-slate-muted hover:text-near'
        }`}
      >
        {t}
        {activeTab === t && (
          <span className="absolute -bottom-px left-0 right-0 h-[2px] bg-near" />
        )}
      </button>
    ))}
  </div>
);

export default ProjectDetailScreen;
