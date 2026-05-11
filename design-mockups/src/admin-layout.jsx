// Admin layout — sidebar nav + topbar + page wrapper
const NAV = [
  { k: 'dashboard', label: 'Дашборд', Icon: IconHome, count: null },
  { k: 'queue', label: 'Очередь модерации', Icon: IconShieldCheck, count: 14, group: 'Модерация' },
  { k: 'applicants', label: 'Заявки продавцов', Icon: IconUser, count: 4 },
  { k: 'disputes', label: 'Спорные диалоги', Icon: IconMessage, count: 3, group: 'Доверие' },
  { k: 'complaints', label: 'Жалобы и скрытые', Icon: IconShield, count: 2 },
  { k: 'users', label: 'База пользователей', Icon: IconGrid, count: null, group: 'Платформа' },
  { k: 'verifications', label: 'Журнал верификаций', Icon: IconCheckDouble, count: null },
];

const Sidebar = ({ active, setScreen }) => (
  <aside className="sidebar w-64 shrink-0 flex flex-col h-screen sticky top-0">
    <div className="px-5 py-5 flex items-center gap-2.5 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="w-7 h-7 grid place-items-center" style={{ background: '#FAFAF9' }}>
        <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: '#1A1714' }}/>
      </div>
      <div>
        <div className="serif text-base leading-none text-white">Часовой</div>
        <div className="mono text-[9px] tracking-[0.2em] text-white/40 mt-1">ADMIN · v 0.4</div>
      </div>
    </div>

    <nav className="flex-1 py-4 overflow-y-auto">
      {NAV.map((n, i) => (
        <React.Fragment key={n.k}>
          {n.group && <div className="px-5 pt-5 pb-2 mono text-[9px] tracking-[0.2em] text-white/30 uppercase">{n.group}</div>}
          <button onClick={() => setScreen(n.k)}
            className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm nav-item ${active===n.k?'nav-active':''}`}>
            <n.Icon size={15} stroke={1.6}/>
            <span className="flex-1 text-left">{n.label}</span>
            {n.count != null && (
              <span className="mono text-[10px] px-1.5 py-0.5 rounded"
                style={{ background: active===n.k?'rgba(196,154,58,0.18)':'rgba(255,255,255,0.06)', color: active===n.k?'var(--gold)':'rgba(255,255,255,0.7)' }}>
                {n.count}
              </span>
            )}
          </button>
        </React.Fragment>
      ))}
    </nav>

    <div className="px-5 py-4 border-t flex items-center gap-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="w-9 h-9 rounded-full grid place-items-center mono text-[11px]" style={{ background: 'var(--gold)', color: '#1A1714' }}>
        {ADMIN_USER.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm text-white truncate">{ADMIN_USER.name}</div>
        <div className="text-[11px] text-white/50 truncate">{ADMIN_USER.role}</div>
      </div>
      <button className="text-white/50 hover:text-white"><IconSettings size={15}/></button>
    </div>
  </aside>
);

const TopBar = ({ title, sub, actions }) => (
  <div className="border-b hairline px-10 py-6 flex items-end justify-between gap-6 sticky top-0 z-20" style={{ background: 'var(--bg)' }}>
    <div className="min-w-0 flex-1">
      {sub && <div className="mono text-[10px] tracking-[0.25em] uppercase mb-1.5 whitespace-nowrap" style={{ color: 'var(--muted)' }}>{sub}</div>}
      <h1 className="serif text-3xl whitespace-nowrap">{title}</h1>
    </div>
    <div className="flex items-center gap-2 shrink-0">
      <div className="relative">
        <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }}/>
        <input className="pl-9 pr-3 py-2 text-sm border hairline bg-transparent w-64" placeholder="Поиск по ID, никнейму…"/>
      </div>
      <button className="p-2 btn-ghost relative">
        <IconBell size={15}/>
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--gold)' }}/>
      </button>
      {actions}
    </div>
  </div>
);

// Severity / status pills tuned for admin
const StatusPill = ({ tone = 'default', children, dot }) => {
  const tones = {
    default: { c: 'var(--text)', bg: 'rgba(15,23,42,0.05)', bd: 'rgba(15,23,42,0.10)' },
    gold:    { c: '#8C6A1A', bg: 'rgba(196,154,58,0.10)', bd: 'rgba(196,154,58,0.40)' },
    emerald: { c: '#065F46', bg: 'rgba(4,120,87,0.08)', bd: 'rgba(4,120,87,0.30)' },
    rose:    { c: '#9F1239', bg: 'rgba(185,28,28,0.07)', bd: 'rgba(185,28,28,0.30)' },
    slate:   { c: '#334155', bg: 'rgba(71,85,105,0.07)', bd: 'rgba(71,85,105,0.25)' },
    muted:   { c: 'var(--muted)', bg: 'transparent', bd: 'var(--border)' },
  };
  const t = tones[tone];
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 mono uppercase tracking-wider whitespace-nowrap"
      style={{ fontSize: 10, color: t.c, background: t.bg, border: `1px solid ${t.bd}` }}>
      {dot && <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.c }}/>}
      {children}
    </span>
  );
};

// 4-eyes decision indicator
const FourEyes = ({ a, b, compact = false }) => {
  const slot = (label, d) => {
    if (!d) {
      return (
        <div className={`flex items-center gap-1.5 ${compact?'text-[11px]':'text-xs'}`}>
          <span className="w-2 h-2 rounded-full border" style={{ borderColor: 'var(--muted)' }}/>
          <span style={{ color: 'var(--muted)' }}>{label} · ожидает</span>
        </div>
      );
    }
    return (
      <div className={`flex items-center gap-1.5 ${compact?'text-[11px]':'text-xs'}`}>
        <span className="w-2 h-2 rounded-full" style={{ background: 'var(--emerald)' }}/>
        <span>{label} · <span className="mono">{d.admin}</span></span>
      </div>
    );
  };
  return <div className="flex flex-col gap-1">{slot('A', a)}{slot('Б', b)}</div>;
};

window.Sidebar = Sidebar;
window.TopBar = TopBar;
window.StatusPill = StatusPill;
window.FourEyes = FourEyes;
window.NAV = NAV;
