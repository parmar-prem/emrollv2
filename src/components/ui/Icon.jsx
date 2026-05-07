const Icon = ({ name, className = 'w-[18px] h-[18px]', stroke = 'currentColor' }) => {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke,
    strokeWidth: 1.5,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };
  switch (name) {
    case 'grid':      return <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>;
    case 'inbox':     return <svg {...props}><path d="M3 13l2-7h14l2 7"/><path d="M3 13v6a1 1 0 001 1h16a1 1 0 001-1v-6"/><path d="M3 13h5l1 2h6l1-2h5"/></svg>;
    case 'briefcase': return <svg {...props}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2"/><path d="M3 13h18"/></svg>;
    case 'folder':    return <svg {...props}><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/></svg>;
    case 'clock':     return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
    case 'receipt':   return <svg {...props}><path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2V3z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>;
    case 'users':     return <svg {...props}><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15 20c0-2.5 2-4 4-4s2.5 1 2.5 3"/></svg>;
    case 'calendar':  return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>;
    case 'wallet':    return <svg {...props}><path d="M3 7a2 2 0 012-2h12v4H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2v-7H5"/><circle cx="17" cy="13" r="1"/></svg>;
    case 'star':      return <svg {...props}><path d="M12 4l2.4 5 5.6.8-4 3.9.9 5.6L12 16.8 7.1 19.3l.9-5.6-4-3.9 5.6-.8L12 4z"/></svg>;
    case 'chart':     return <svg {...props}><path d="M4 20V4M4 20h16"/><rect x="7" y="11" width="3" height="6"/><rect x="12" y="7" width="3" height="10"/><rect x="17" y="14" width="3" height="3"/></svg>;
    case 'gear':      return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1-1.5 1.7 1.7 0 00-1.8.3l-.1.1A2 2 0 114.3 17l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1 1.7 1.7 0 00-.3-1.8L4.2 7.2A2 2 0 117 4.4l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1A2 2 0 1119.7 7l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>;
    case 'bell':      return <svg {...props}><path d="M6 16V11a6 6 0 1112 0v5l1.5 2H4.5L6 16z"/><path d="M10 20a2 2 0 004 0"/></svg>;
    case 'search':    return <svg {...props}><circle cx="11" cy="11" r="6"/><path d="M20 20l-3.5-3.5"/></svg>;
    case 'arrow-right':  return <svg {...props}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case 'arrow-up':     return <svg {...props}><path d="M12 19V5M6 11l6-6 6 6"/></svg>;
    case 'arrow-down':   return <svg {...props}><path d="M12 5v14M6 13l6 6 6-6"/></svg>;
    case 'chevron-left':        return <svg {...props}><path d="M14 6l-6 6 6 6"/></svg>;
    case 'chevron-right':       return <svg {...props}><path d="M10 6l6 6-6 6"/></svg>;
    case 'chevron-double-left': return <svg {...props}><path d="M11 6l-6 6 6 6M19 6l-6 6 6 6"/></svg>;
    case 'sort':      return <svg {...props}><path d="M8 9l4-4 4 4M8 15l4 4 4-4"/></svg>;
    case 'check':     return <svg {...props}><path d="M5 12l4 4 10-10"/></svg>;
    case 'plus':      return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case 'filter':    return <svg {...props}><path d="M4 5h16l-6 8v6l-4-2v-4L4 5z"/></svg>;
    case 'download':  return <svg {...props}><path d="M12 4v12M6 12l6 6 6-6M4 20h16"/></svg>;
    case 'spark':     return <svg {...props}><path d="M3 17l5-6 4 4 4-7 5 9"/></svg>;
    case 'list':      return <svg {...props}><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="0.8"/><circle cx="4" cy="12" r="0.8"/><circle cx="4" cy="18" r="0.8"/></svg>;
    case 'grid-plus': return <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/></svg>;
    case 'user':      return <svg {...props}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>;
    case 'document':  return <svg {...props}><path d="M6 3h9l4 4v14a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>;
    case 'currency':  return <svg {...props}><path d="M16 7H9.5a2.5 2.5 0 000 5h5a2.5 2.5 0 010 5H7"/><path d="M12 4v3M12 17v3"/></svg>;
    case 'ledger':    return <svg {...props}><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18M4 8h4M4 13h4M4 17h4"/></svg>;
    case 'trend':     return <svg {...props}><path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/></svg>;
    case 'more':      return <svg {...props}><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/></svg>;
    case 'x':         return <svg {...props}><path d="M6 6l12 12M18 6L6 18"/></svg>;
    case 'external':  return <svg {...props}><path d="M14 4h6v6M20 4l-9 9M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4"/></svg>;
    default:          return <svg {...props}><circle cx="12" cy="12" r="8"/></svg>;
  }
};

export default Icon;
