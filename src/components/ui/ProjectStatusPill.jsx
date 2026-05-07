import Badge from './Badge';

const ProjectStatusPill = ({ status }) => {
  if (status === 'Active') {
    return (
      <span className="inline-flex items-center gap-1.5 mono-label text-green">
        <span className="w-1.5 h-1.5 rounded-full bg-green" />
        Active
      </span>
    );
  }
  if (status === 'On Hold')   return <Badge tone="coral" outline>On Hold</Badge>;
  if (status === 'Completed') return <Badge tone="slate">Completed</Badge>;
  return <Badge tone="slate">{status}</Badge>;
};

export default ProjectStatusPill;
