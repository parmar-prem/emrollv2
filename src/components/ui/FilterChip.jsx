import Icon from './Icon';

const FilterChip = ({ children, onRemove }) => (
  <span className="inline-flex items-center gap-2 h-7 pl-3 pr-2 rounded-full border border-coral text-coral text-[12px] mono-label">
    {children}
    <button
      onClick={onRemove}
      className="w-4 h-4 grid place-items-center rounded-full hover:bg-coral/10"
    >
      <Icon name="x" className="w-3 h-3" stroke="#ff7759" />
    </button>
  </span>
);

export default FilterChip;
