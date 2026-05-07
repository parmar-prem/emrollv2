import Icon from '../../components/ui/Icon';
import PillButton from '../../components/ui/PillButton';

const DashboardPageHeader = () => (
  <div className="flex items-end justify-between mb-8">
    <div>
      <div className="mono-label text-slate-muted mb-2">Wednesday · May 7, 2026</div>
      <h1 className="text-[44px] display-tight text-near">Good morning, Aanya.</h1>
      <p className="text-[16px] text-slate-mid mt-2 max-w-xl">
        Twelve time logs need your sign-off and revenue is up 10% month-over-month.
        Here is the day at Code Theorem.
      </p>
    </div>
    <div className="flex items-center gap-2">
      <PillButton variant="outline" size="md">
        <Icon name="download" className="w-4 h-4" /> Export
      </PillButton>
      <PillButton variant="primary" size="md">
        <Icon name="plus" className="w-4 h-4" /> Add entry
      </PillButton>
    </div>
  </div>
);

export default DashboardPageHeader;
