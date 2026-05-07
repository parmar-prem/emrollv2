import Icon from './Icon';

const Delta = ({ dir, value }) => (
  <span className={`inline-flex items-center gap-1 mono-label ${dir === 'up' ? 'text-green' : 'text-coral'}`}>
    <Icon name={dir === 'up' ? 'arrow-up' : 'arrow-down'} className="w-3 h-3" />
    {value}
  </span>
);

export default Delta;
