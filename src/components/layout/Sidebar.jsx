import Icon from '../ui/Icon';
import Avatar from '../ui/Avatar';
import { NAV_GROUPS } from '../../data/nav';

const Sidebar = ({ collapsed, setCollapsed, active, setActive }) => {
  const sidebarWidth = collapsed ? 64 : 240;

  return (
    <aside
      className="fixed left-0 top-0 bottom-0 z-30 flex flex-col text-white"
      style={{
        width: sidebarWidth,
        background: '#17171c',
        transition: 'width 220ms cubic-bezier(.2,.8,.2,1)',
      }}
    >
      <SidebarBrand collapsed={collapsed} />
      <SidebarNav
        collapsed={collapsed}
        active={active}
        setActive={setActive}
      />
      <SidebarFooter collapsed={collapsed} setCollapsed={setCollapsed} />
    </aside>
  );
};

const SidebarBrand = ({ collapsed }) => (
  <div className="h-[64px] flex items-center px-4 border-b border-white/5 shrink-0">
    <div
      className="w-8 h-8 rounded-lg shrink-0 grid place-items-center"
      style={{ background: '#003c33' }}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4"
        fill="none"
        stroke="#edfce9"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 19V5l7 7 7-7v14" />
      </svg>
    </div>
    {!collapsed && (
      <div className="ml-2.5 overflow-hidden">
        <div className="text-[16px] heading-tight">Emroll</div>
        <div className="mono-label text-white/40 -mt-0.5">Code Theorem</div>
      </div>
    )}
  </div>
);

const SidebarNav = ({ collapsed, active, setActive }) => (
  <nav className="flex-1 overflow-y-auto nice-scroll py-3">
    {NAV_GROUPS.map((group) => (
      <div key={group.label} className="mb-2">
        {!collapsed && (
          <div
            className="mono-label text-white/30 px-4 mt-3 mb-1.5"
            style={{ fontSize: '11px' }}
          >
            {group.label.toUpperCase()}
          </div>
        )}
        {collapsed && <div className="h-px bg-white/5 mx-3 my-2" />}
        <ul>
          {group.items.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              isActive={active === item.id}
              collapsed={collapsed}
              onClick={() => setActive(item.id)}
            />
          ))}
        </ul>
      </div>
    ))}
  </nav>
);

const NavItem = ({ item, isActive, collapsed, onClick }) => (
  <li>
    <button
      onClick={onClick}
      className="relative w-full h-10 flex items-center gap-3 px-4 text-[14px] transition-colors group"
      style={
        isActive
          ? { background: '#003c33', boxShadow: 'inset 4px 0 0 #edfce9', color: '#ffffff' }
          : { color: '#93939f' }
      }
      onMouseEnter={(e) => {
        if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
      }}
      onMouseLeave={(e) => {
        if (!isActive) e.currentTarget.style.background = 'transparent';
      }}
      title={collapsed ? item.label : undefined}
    >
      <Icon
        name={item.icon}
        className="w-[20px] h-[20px] shrink-0"
        stroke={isActive ? '#ffffff' : '#93939f'}
      />
      {!collapsed && <span className="flex-1 text-left">{item.label}</span>}
    </button>
  </li>
);

const SidebarFooter = ({ collapsed, setCollapsed }) => (
  <div className="border-t border-white/5 p-3 shrink-0">
    {!collapsed ? (
      <div className="flex items-center gap-2">
        <button
          className="w-8 h-8 grid place-items-center rounded-full text-white/60 hover:text-white hover:bg-white/10"
          title="Settings"
        >
          <Icon name="gear" className="w-[18px] h-[18px]" />
        </button>
        <div className="flex items-center gap-2 flex-1 min-w-0 px-2 h-9 rounded-md hover:bg-white/5 cursor-pointer">
          <Avatar name="Aanya Iyer" size={28} />
          <div className="min-w-0 flex-1">
            <div className="text-[13px] truncate text-white">Aanya Iyer</div>
            <div className="mono-label text-white/40 truncate">Admin</div>
          </div>
        </div>
        <button
          onClick={() => setCollapsed(true)}
          className="w-7 h-7 grid place-items-center rounded-full text-white/60 hover:text-white hover:bg-white/10"
          title="Collapse"
        >
          <Icon name="chevron-double-left" className="w-[14px] h-[14px]" />
        </button>
      </div>
    ) : (
      <div className="flex flex-col items-center gap-2">
        <button
          className="w-9 h-9 grid place-items-center rounded-full text-white/60 hover:text-white hover:bg-white/10"
          title="Settings"
        >
          <Icon name="gear" className="w-[18px] h-[18px]" />
        </button>
        <Avatar name="Aanya Iyer" size={28} />
        <button
          onClick={() => setCollapsed(false)}
          className="w-7 h-7 grid place-items-center rounded-full text-white/60 hover:text-white hover:bg-white/10"
          title="Expand"
        >
          <Icon name="chevron-right" className="w-[14px] h-[14px]" />
        </button>
      </div>
    )}
  </div>
);

export default Sidebar;
