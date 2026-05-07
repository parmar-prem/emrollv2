import { useRef } from 'react';
import Badge from '../../components/ui/Badge';
import Icon from '../../components/ui/Icon';
import { HOLIDAYS } from '../../data/dashboard';

const typeBadge = (t) => {
  if (t === 'National') return <Badge tone="ink">National</Badge>;
  if (t === 'Regional') return <Badge tone="green">Regional</Badge>;
  return <Badge tone="coral" outline>Optional</Badge>;
};

const HolidaysStrip = () => {
  const ref = useRef(null);
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });

  return (
    <div>
      <div className="flex items-end justify-between mb-4">
        <div>
          <div className="mono-label text-slate-muted mb-1">Coming up</div>
          <h3 className="text-[20px] heading-tight text-near">Upcoming Holidays</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => scroll(-1)}
            className="w-8 h-8 grid place-items-center rounded-full border border-border text-slate-mid hover:border-near hover:text-near"
          >
            <Icon name="chevron-left" className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => scroll(1)}
            className="w-8 h-8 grid place-items-center rounded-full border border-border text-slate-mid hover:border-near hover:text-near"
          >
            <Icon name="chevron-right" className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <div ref={ref} className="flex gap-3 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
        {HOLIDAYS.map((h) => (
          <div
            key={h.id}
            className="flex items-center gap-3 px-5 h-[56px] rounded-[30px] border border-hairline bg-white shrink-0 hover:border-near transition-colors"
          >
            <div className="font-mono text-[12px] text-slate-mid w-12">{h.date}</div>
            <div className="w-px h-6 bg-hairline" />
            <div className="text-[14px] text-near whitespace-nowrap">{h.name}</div>
            {typeBadge(h.type)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HolidaysStrip;
