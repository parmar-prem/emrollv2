import Avatar from '../../components/ui/Avatar';
import Icon from '../../components/ui/Icon';
import { ACTIVITY_FEED } from '../../data/dashboard';

const ActivityFeed = () => (
  <div className="rounded-2xl border border-border bg-white flex flex-col">
    <div className="p-6 pb-3 flex items-center justify-between">
      <div>
        <div className="mono-label text-slate-muted mb-1">Live</div>
        <h3 className="text-[20px] heading-tight text-near">Recent Activity</h3>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-green pulse-dot" />
        <span className="mono-label text-slate-mid">live</span>
      </div>
    </div>
    <div className="flex-1 overflow-y-auto nice-scroll px-6 max-h-[520px]">
      {ACTIVITY_FEED.map((f) => (
        <a
          key={f.id}
          href="#"
          className="group flex items-start gap-3 py-4 border-b border-hairline last:border-b-0"
        >
          <Avatar name={f.who} size={32} />
          <div className="flex-1 min-w-0">
            <div className="text-[14px] text-ink leading-snug">
              <span className="text-near">{f.who}</span>{' '}
              <span className="text-slate-mid">{f.what}</span>
            </div>
            <div className="mono-label text-slate-muted mt-1">{f.when}</div>
          </div>
          <Icon
            name="arrow-right"
            className="w-4 h-4 text-slate-muted group-hover:text-near transition-colors mt-0.5"
          />
        </a>
      ))}
    </div>
    <div className="p-4 border-t border-hairline">
      <a href="#" className="ulink text-[13px] text-near">See full timeline</a>
    </div>
  </div>
);

export default ActivityFeed;
