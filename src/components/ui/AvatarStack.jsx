import Avatar from './Avatar';

const AvatarStack = ({ names = [], max = 4, size = 24 }) => {
  const visible = names.slice(0, max);
  const overflow = names.length - visible.length;
  return (
    <div className="flex items-center">
      {visible.map((n, i) => (
        <div
          key={n}
          className="rounded-full"
          style={{
            marginLeft: i === 0 ? 0 : -8,
            border: '1.5px solid #fff',
            borderRadius: '999px',
          }}
        >
          <Avatar name={n} size={size} />
        </div>
      ))}
      {overflow > 0 && (
        <div
          className="inline-flex items-center justify-center rounded-full font-mono bg-near text-white"
          style={{
            width: size,
            height: size,
            fontSize: Math.round(size * 0.36),
            marginLeft: -8,
            border: '1.5px solid #fff',
          }}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
};

export default AvatarStack;
