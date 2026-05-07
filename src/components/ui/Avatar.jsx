const AVATAR_TONES = ['#003c33', '#17171c', '#75758a', '#1863dc', '#ff7759'];

export const toneFor = (name) =>
  AVATAR_TONES[(name.charCodeAt(0) + name.length) % AVATAR_TONES.length];

export const initialsOf = (name) =>
  name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();

const Avatar = ({ name, size = 28, className = '' }) => (
  <div
    className={`inline-flex items-center justify-center rounded-full text-white font-mono shrink-0 ${className}`}
    style={{
      width: size,
      height: size,
      background: toneFor(name),
      fontSize: Math.round(size * 0.36),
    }}
  >
    {initialsOf(name)}
  </div>
);

export default Avatar;
