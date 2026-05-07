import { useState } from 'react';
import Badge from '../../components/ui/Badge';
import { REVENUE_CHART } from '../../data/dashboard';

const RevenueChart = () => {
  const data = REVENUE_CHART;
  const W = 600, H = 240, PL = 44, PR = 12, PT = 12, PB = 32;
  const innerW = W - PL - PR;
  const innerH = H - PT - PB;
  const stepX = innerW / data.length;
  const barW = stepX * 0.55;
  const xFor = (i) => PL + stepX * i + stepX / 2;
  const yFor = (v) => PT + innerH - (v / 500) * innerH;
  const yTicks = [0, 125, 250, 375, 500];
  const [hover, setHover] = useState(null);

  return (
    <div className="rounded-2xl border border-border bg-white p-6">
      <div className="flex items-start justify-between mb-1">
        <div>
          <div className="mono-label text-slate-muted mb-1">Q2 · monthly</div>
          <h3 className="text-[20px] heading-tight text-near">Revenue This Month</h3>
        </div>
        <Badge tone="green">+10.0% MoM</Badge>
      </div>
      <div className="flex items-baseline gap-3 mt-3 mb-4">
        <div className="text-[34px] display-tight text-near">$486,210</div>
        <div className="text-[13px] text-slate-mid">May, current month</div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
        {yTicks.map((t) => (
          <g key={t}>
            <text
              x={PL - 8}
              y={yFor(t) + 4}
              textAnchor="end"
              fontSize="10"
              fill="#93939f"
              fontFamily="IBM Plex Mono, monospace"
            >
              ${t}k
            </text>
            <line
              x1={PL} x2={W - PR}
              y1={yFor(t)} y2={yFor(t)}
              stroke="#f2f2f2"
              strokeWidth="1"
            />
          </g>
        ))}
        {data.map((d, i) => {
          const y = yFor(d.value);
          const fill = d.current ? '#ff7759' : '#003c33';
          return (
            <g
              key={d.month}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={xFor(i) - barW / 2}
                y={y}
                width={barW}
                height={PT + innerH - y}
                rx="3"
                fill={fill}
                style={{
                  opacity: hover != null && hover !== i ? 0.55 : 1,
                  transition: 'opacity 150ms',
                }}
              />
              {d.current && (
                <text
                  x={xFor(i)}
                  y={y - 8}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#ff7759"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  ${d.value}k
                </text>
              )}
            </g>
          );
        })}
        {data.map((d, i) => (
          <text
            key={d.month}
            x={xFor(i)}
            y={H - 10}
            textAnchor="middle"
            fontSize="11"
            fill={d.current ? '#17171c' : '#93939f'}
            fontFamily="IBM Plex Mono, monospace"
          >
            {d.month.toUpperCase()}
          </text>
        ))}
      </svg>
    </div>
  );
};

export default RevenueChart;
