import Badge from './Badge';
import Delta from './Delta';

const StatCard = ({ card }) => (
  <div className="rounded-2xl border border-border bg-stone p-5 flex flex-col justify-between min-h-[148px]">
    <div className="flex items-start justify-between">
      <div className="mono-label text-slate-mid">{card.label}</div>
      {card.delta && <Delta dir={card.delta.dir} value={card.delta.value} />}
    </div>
    <div>
      <div className="text-[40px] display-tight text-near mb-2">{card.value}</div>
      <div className="flex items-center gap-2 flex-wrap">
        {card.badge && (
          <Badge tone={card.badge.tone} outline={card.badge.tone === 'coral'}>
            {card.badge.text}
          </Badge>
        )}
        <span className="text-[13px] text-slate-mid">{card.sub}</span>
      </div>
    </div>
  </div>
);

export default StatCard;
