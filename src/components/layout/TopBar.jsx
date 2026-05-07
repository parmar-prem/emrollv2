import Icon from '../ui/Icon';
import Avatar from '../ui/Avatar';

const TopBar = ({ sidebarWidth, crumbs }) => (
  <header
    className="fixed top-0 right-0 h-[64px] bg-white border-b border-border z-20 flex items-center justify-between px-8"
    style={{ left: sidebarWidth, transition: 'left 220ms cubic-bezier(.2,.8,.2,1)' }}
  >
    <Breadcrumbs crumbs={crumbs} />
    <TopBarActions />
  </header>
);

const Breadcrumbs = ({ crumbs }) => (
  <div className="flex items-center gap-2 text-[14px]">
    {crumbs.map((c, i) => (
      <span key={i} className="flex items-center gap-2">
        {i > 0 && <span className="text-hairline">/</span>}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); c.onClick && c.onClick(); }}
          className={c.active ? 'text-near' : 'text-slate-muted hover:text-near'}
        >
          {c.label}
        </a>
      </span>
    ))}
  </div>
);

const TopBarActions = () => (
  <div className="flex items-center gap-2">
    <button className="relative w-9 h-9 grid place-items-center rounded-full hover:bg-stone">
      <Icon name="bell" className="w-[18px] h-[18px]" stroke="#17171c" />
      <span
        className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full text-[10px] text-white grid place-items-center font-mono"
        style={{ background: '#ff7759' }}
      >
        4
      </span>
    </button>
    <button className="flex items-center gap-2 pl-1 pr-2 h-9 rounded-pill hover:bg-stone">
      <Avatar name="Aanya Iyer" size={28} />
      <div className="hidden lg:block text-left leading-tight">
        <div className="text-[13px] text-near">Aanya Iyer</div>
        <div className="mono-label text-slate-muted">Admin</div>
      </div>
    </button>
  </div>
);

export default TopBar;
