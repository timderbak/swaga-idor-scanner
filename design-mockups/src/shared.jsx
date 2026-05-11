// Shared: badges, header, footer, listing card
const Badge = ({ kind, compact = false }) => {
  const map = {
    gold: { label: 'Подлинность подтверждена', short: 'AUTH', color: '#C49A3A', bg: 'rgba(196,154,58,0.10)', border: 'rgba(196,154,58,0.45)', Icon: IconShieldCheck },
    manual: { label: 'Проверено вручную', short: 'MANUAL', color: '#047857', bg: 'rgba(4,120,87,0.08)', border: 'rgba(4,120,87,0.30)', Icon: IconCheckDouble },
    ai: { label: 'Проверено AI', short: 'AI', color: '#475569', bg: 'rgba(71,85,105,0.07)', border: 'rgba(71,85,105,0.25)', Icon: IconSparkles },
  };
  const cfg = map[kind];
  const Icon = cfg.Icon;
  if (compact) {
    return (
      <span title={cfg.label}
        className="inline-flex items-center justify-center"
        style={{ width: 22, height: 22, background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}>
        <Icon size={12} stroke={2} />
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 mono uppercase tracking-wider"
      style={{ fontSize: 10, background: cfg.bg, border: `1px solid ${cfg.border}`, color: cfg.color }}>
      <Icon size={11} stroke={2} />
      {cfg.short}
    </span>
  );
};

const Pill = ({ children, tone = "default" }) => {
  const tones = {
    default: { color: 'var(--text)', bg: 'rgba(15,23,42,0.05)', border: 'rgba(15,23,42,0.10)' },
    gold:    { color: '#8C6A1A', bg: 'rgba(196,154,58,0.12)', border: 'rgba(196,154,58,0.40)' },
    muted:   { color: 'var(--muted)', bg: 'transparent', border: 'var(--border)' },
  };
  const t = tones[tone];
  return (
    <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] tracking-wide"
      style={{ color: t.color, background: t.bg, border: `1px solid ${t.border}` }}>
      {children}
    </span>
  );
};

const Header = ({ active, setScreen, dark, setDark }) => (
  <header className="border-b hairline sticky top-0 z-30" style={{ background: 'var(--bg)' }}>
    <div className="max-w-[1280px] mx-auto px-8 h-16 flex items-center justify-between">
      <div className="flex items-center gap-10">
        <button onClick={() => setScreen('home')} className="flex items-center gap-2.5">
          <div className="w-7 h-7 grid place-items-center" style={{ background: 'var(--text)' }}>
            <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: 'var(--bg)' }} />
          </div>
          <span className="serif text-xl">Часовой&nbsp;маркетплейс</span>
        </button>
        <nav className="flex items-center gap-7 text-sm">
          {[['catalog','Каталог'], ['identify','Идентифицировать'], ['chat','Сообщения']].map(([k,l]) => (
            <button key={k} onClick={() => setScreen(k)}
              className={`py-1 transition-opacity ${active===k?'tab-active opacity-100':'opacity-70 hover:opacity-100'}`}>
              {l}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-1.5">
        <button className="p-2 hover:bg-black/5"><IconSearch size={18}/></button>
        <button className="p-2 hover:bg-black/5 relative">
          <IconBell size={18}/>
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--gold)'}}/>
        </button>
        <button onClick={() => setDark(!dark)} className="p-2 hover:bg-black/5">
          {dark ? <IconSun size={18}/> : <IconMoon size={18}/>}
        </button>
        <div className="w-px h-5 mx-2" style={{ background: 'var(--border)'}}/>
        <button onClick={() => setScreen('profile')} className="flex items-center gap-2 px-2 py-1.5 hover:bg-black/5">
          <div className="w-7 h-7 rounded-full grid place-items-center text-[11px] mono"
            style={{ background: 'var(--text)', color: 'var(--bg)' }}>МК</div>
          <span className="text-sm">Профиль</span>
        </button>
        <button className="ml-2 px-3 py-2 text-sm btn-primary">Подать объявление</button>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="border-t hairline mt-24" style={{ background: 'var(--bg)' }}>
    <div className="max-w-[1280px] mx-auto px-8 py-14 grid grid-cols-12 gap-8">
      <div className="col-span-4">
        <div className="serif text-2xl mb-3">Часовой маркетплейс</div>
        <p className="text-sm" style={{ color: 'var(--muted)' }}>
          Площадка для частных коллекционеров. Каждый лот проходит независимую верификацию подлинности перед публикацией.
        </p>
        <div className="mt-6 flex items-center gap-2 text-xs mono uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"/>
          1 248 верифицированных лотов
        </div>
      </div>
      <div className="col-span-2">
        <div className="text-xs mono uppercase tracking-wider mb-3" style={{ color: 'var(--muted)' }}>Площадка</div>
        <ul className="space-y-2 text-sm">
          <li>Каталог</li><li>Бренды</li><li>Идентификация</li><li>Подписка</li>
        </ul>
      </div>
      <div className="col-span-2">
        <div className="text-xs mono uppercase tracking-wider mb-3" style={{ color: 'var(--muted)' }}>Доверие</div>
        <ul className="space-y-2 text-sm">
          <li>Как мы проверяем</li><li>4-eyes для продавцов</li><li>Безопасная сделка</li><li>Правила</li>
        </ul>
      </div>
      <div className="col-span-2">
        <div className="text-xs mono uppercase tracking-wider mb-3" style={{ color: 'var(--muted)' }}>Поддержка</div>
        <ul className="space-y-2 text-sm">
          <li>Помощь</li><li>Связаться</li><li>Спорные ситуации</li>
        </ul>
      </div>
      <div className="col-span-2">
        <div className="text-xs mono uppercase tracking-wider mb-3" style={{ color: 'var(--muted)' }}>Новости</div>
        <p className="text-sm mb-3" style={{ color: 'var(--muted)' }}>Подборки и новые лоты раз в неделю.</p>
        <div className="flex items-center border hairline">
          <input className="flex-1 px-3 py-2 text-sm bg-transparent" placeholder="email"/>
          <button className="px-3 py-2 btn-primary text-xs"><IconArrowRight size={14}/></button>
        </div>
      </div>
    </div>
    <div className="border-t hairline">
      <div className="max-w-[1280px] mx-auto px-8 py-5 flex justify-between text-xs mono" style={{ color: 'var(--muted)' }}>
        <span>© 2026 Часовой маркетплейс · ОГРН 1187700XXXXXX</span>
        <span>v 0.4 · Москва</span>
      </div>
    </div>
  </footer>
);

const ListingCard = ({ listing, onClick, compact = false }) => (
  <div onClick={onClick} role="button" tabIndex={0} className="text-left card-hover group cursor-pointer" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
    <div className="relative">
      <WatchTile listing={listing} ratio={compact ? 1 : 1.05} padding="p-7" />
      <span onClick={(e) => e.stopPropagation()} role="button" tabIndex={0} className="absolute top-3 right-3 w-8 h-8 grid place-items-center bg-white/90 hover:bg-white cursor-pointer">
        <IconHeart size={15} />
      </span>
      <div className="absolute bottom-3 left-3 mono text-[10px] tracking-wider uppercase" style={{ color: 'var(--muted)' }}>
        {listing.year}
      </div>
    </div>
    <div className="p-4">
      <div className="flex items-start justify-between gap-2 mb-1">
        <div className="min-w-0">
          <div className="text-xs mono uppercase tracking-wider truncate" style={{ color: 'var(--muted)' }}>{listing.brand}</div>
          <div className="serif text-lg leading-tight truncate">{listing.model}</div>
        </div>
        <div className="flex flex-col gap-1 items-end shrink-0">
          {listing.badges.map((b) => <Badge key={b} kind={b} compact />)}
        </div>
      </div>
      <div className="flex items-baseline justify-between mt-3">
        <div className="serif text-xl">{fmt(listing.price)}</div>
        <div className="text-xs flex items-center gap-1" style={{ color: 'var(--muted)' }}>
          <IconMapPin size={12}/> {listing.city}
        </div>
      </div>
      <div className="mt-3 pt-3 border-t hairline flex items-center justify-between text-xs" style={{ color: 'var(--muted)' }}>
        <span className="truncate">{listing.seller.name}</span>
        <span className="flex items-center gap-1"><IconStar size={11} className="text-amber-500"/> {listing.seller.rating}</span>
      </div>
    </div>
  </div>
);

window.Badge = Badge;
window.Pill = Pill;
window.Header = Header;
window.Footer = Footer;
window.ListingCard = ListingCard;
