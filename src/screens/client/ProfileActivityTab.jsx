import Avatar from '../../components/ui/Avatar';
import { CLIENT_ACTIVITY } from '../../data/clients';

const ProfileActivityTab = () => (
  <div>
    <h2 className="text-[20px] heading-tight text-near mb-2">Activity</h2>
    {CLIENT_ACTIVITY.map((a) => (
      <div key={a.id} className="flex items-start gap-3 py-4 border-b border-hairline">
        <Avatar name={a.who} size={32} />
        <div className="flex-1">
          <div className="text-[14px] text-ink leading-snug">
            <span className="text-near">{a.who}</span>{' '}
            <span className="text-slate-mid">{a.what}</span>
          </div>
          <div className="mono-label text-slate-muted mt-1">{a.when}</div>
        </div>
      </div>
    ))}
  </div>
);

export default ProfileActivityTab;
