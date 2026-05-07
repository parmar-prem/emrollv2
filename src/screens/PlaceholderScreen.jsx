import Icon from '../components/ui/Icon';

const PlaceholderScreen = ({ navItem }) => (
  <div className="grid place-items-center py-32 text-center">
    <div className="w-16 h-16 rounded-2xl border border-hairline grid place-items-center mb-5">
      <Icon name={navItem?.icon || 'grid'} className="w-7 h-7 text-slate-muted" />
    </div>
    <div className="text-[28px] heading-tight text-near">{navItem?.label || 'Module'}</div>
    <div className="text-[15px] text-slate-muted mt-2 max-w-md">
      This module is part of the Emroll roadmap. Switch to{' '}
      <span className="text-near">Clients</span> or{' '}
      <span className="text-near">Projects</span> to see the implemented screens.
    </div>
  </div>
);

export default PlaceholderScreen;
