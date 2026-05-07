import Badge from '../../components/ui/Badge';
import { CLIENT_INVOICES_FOR_PROFILE } from '../../data/clients';

const ProfileInvoicesTab = () => (
  <div>
    <div className="flex items-end justify-between mb-2">
      <h2 className="text-[20px] heading-tight text-near">Recent Invoices</h2>
      <div className="mono-label text-slate-muted">Last 5</div>
    </div>
    <div className="grid grid-cols-[1.4fr_0.8fr_1fr_1fr_1fr_auto] gap-4 mono-label text-slate-muted py-3 border-b border-hairline">
      <div>Invoice #</div>
      <div>Type</div>
      <div>Amount</div>
      <div>Status</div>
      <div>Date</div>
      <div></div>
    </div>
    {CLIENT_INVOICES_FOR_PROFILE.map((inv) => (
      <div
        key={inv.id}
        className="grid grid-cols-[1.4fr_0.8fr_1fr_1fr_1fr_auto] gap-4 items-center py-4 border-b border-hairline"
      >
        <div className="text-[12px] font-mono text-near">{inv.id}</div>
        <div>
          {inv.type === 'Proforma'
            ? <Badge tone="coral" outline>Proforma</Badge>
            : <Badge tone="ink">Official</Badge>}
        </div>
        <div className="text-[14px] text-near font-mono">{inv.amount}</div>
        <div>
          {inv.status === 'Paid'    && <Badge tone="green">Paid</Badge>}
          {inv.status === 'Sent'    && <Badge tone="ink" outline>Sent</Badge>}
          {inv.status === 'Overdue' && <Badge tone="coral">Overdue</Badge>}
          {inv.status === 'Draft'   && <Badge tone="slate" outline>Draft</Badge>}
        </div>
        <div className="text-[12px] font-mono text-slate-mid">{inv.date}</div>
        <a href="#" className="ulink text-[13px] text-near">PDF</a>
      </div>
    ))}
    <div className="pt-4">
      <a href="#" className="ulink text-[13px] text-near">View All Invoices →</a>
    </div>
  </div>
);

export default ProfileInvoicesTab;
