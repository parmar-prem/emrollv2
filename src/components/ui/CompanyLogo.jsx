const CompanyLogo = ({ name, tone = '#003c33', size = 40, radius = 8 }) => {
  const initials = name
    .split(/[\s&·-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <div
      className="inline-flex items-center justify-center text-white font-mono shrink-0"
      style={{
        width: size,
        height: size,
        background: tone,
        borderRadius: radius,
        fontSize: Math.round(size * 0.34),
        letterSpacing: '0.5px',
      }}
    >
      {initials}
    </div>
  );
};

export default CompanyLogo;
