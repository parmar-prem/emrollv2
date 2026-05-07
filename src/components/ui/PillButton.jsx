const sizeClasses = {
  xs: 'h-7 px-3 text-[12px]',
  sm: 'h-8 px-4 text-[13px]',
  md: 'h-10 px-5 text-[14px]',
};

const variantClasses = {
  primary: 'bg-near text-white hover:bg-black',
  inverse: 'bg-white text-near hover:bg-stone',
  outline: 'bg-white text-near border border-hairline hover:border-near',
  ghost:   'bg-transparent text-ink hover:bg-stone',
};

const PillButton = ({
  children,
  variant = 'primary',
  size = 'sm',
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`inline-flex items-center gap-1.5 rounded-pill transition-colors ${sizeClasses[size]} ${variantClasses[variant]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
  >
    {children}
  </button>
);

export default PillButton;
