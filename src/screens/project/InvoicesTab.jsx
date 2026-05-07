import Badge from '../../components/ui/Badge';
import Icon from '../../components/ui/Icon';

const PIPELINE_STEPS = [
  'Proforma Draft', 'Proforma Ready', 'Sent to Client',
  'Payment Received', 'Official Invoice', 'Paid',
];

const InvoicesTab = ({ project }) => {
  const activeStep = project.pipelineStep;
  return (
    <div>
      <div className="rounded-2xl border border-border bg-white p-6 mb-6">
        <div className="mono-label text-slate-muted mb-4">Invoice Pipeline</div>
        <div className="flex items-start">
          {PIPELINE_STEPS.map((step, i) => {
            const done    = i < activeStep;
            const current = i === activeStep;
            return (
              <PipelineStep
                key={step}
                step={step}
                index={i}
                done={done}
                current={current}
                isLast={i === PIPELINE_STEPS.length - 1}
                activeStep={activeStep}
              />
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-white overflow-hidden">
        <div className="grid grid-cols-[1.4fr_0.8fr_1fr_1fr_1fr_auto] gap-4 px-6 py-3 border-b border-hairline bg-stone/30">
          {['Invoice #', 'Type', 'Amount', 'Status', 'Date', 'PDF'].map((h) => (
            <div key={h} className="mono-label text-slate-muted">{h}</div>
          ))}
        </div>
        {project.invoices.map((inv) => (
          <div
            key={inv.id}
            className="grid grid-cols-[1.4fr_0.8fr_1fr_1fr_1fr_auto] gap-4 items-center px-6 py-3.5 border-b border-hairline last:border-b-0"
          >
            <div className="text-[12px] font-mono text-near">{inv.id}</div>
            <div>
              {inv.type === 'Proforma'
                ? <Badge tone="coral" outline>Proforma</Badge>
                : <Badge tone="ink">Official</Badge>}
            </div>
            <div className="text-[14px] text-near font-mono">{inv.amount}</div>
            <div>
              {inv.status === 'Paid'  && <Badge tone="green">Paid</Badge>}
              {inv.status === 'Sent'  && <Badge tone="ink" outline>Sent</Badge>}
              {inv.status === 'Draft' && <Badge tone="slate" outline>Draft</Badge>}
            </div>
            <div className="text-[12px] font-mono text-slate-mid">{inv.date}</div>
            <a href="#" className="ulink text-[13px] text-near">Download PDF</a>
          </div>
        ))}
      </div>
    </div>
  );
};

const PipelineStep = ({ step, index, done, current, isLast, activeStep }) => (
  <>
    <div className="flex flex-col items-center" style={{ width: 110 }}>
      <div
        className={`w-7 h-7 rounded-full grid place-items-center mb-2 ${
          done
            ? 'bg-green text-white'
            : current
            ? 'bg-near text-white'
            : 'bg-white border border-hairline text-slate-muted'
        }`}
      >
        {done ? (
          <Icon name="check" className="w-3.5 h-3.5" />
        ) : (
          <span className="text-[12px] font-mono">{index + 1}</span>
        )}
      </div>
      <div
        className={`mono-label text-center leading-tight ${
          done ? 'text-green' : current ? 'text-near' : 'text-slate-muted'
        }`}
      >
        {step}
      </div>
    </div>
    {!isLast && (
      <div
        className="flex-1 h-px mt-3.5"
        style={{ background: index < activeStep ? '#003c33' : '#d9d9dd' }}
      />
    )}
  </>
);

export default InvoicesTab;
