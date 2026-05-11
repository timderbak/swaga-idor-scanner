// Mobile — 6 iPhone frames horizontally
const StatusBar = () => (
  <div className="status-bar">
    <span>9:41</span>
    <div className="dynamic-island"/>
    <div className="flex items-center gap-1.5">
      {/* signal */}
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.5"/><rect x="4.5" y="5" width="3" height="6" rx="0.5"/><rect x="9" y="3" width="3" height="8" rx="0.5"/><rect x="13.5" y="0" width="3" height="11" rx="0.5"/></svg>
      {/* wifi */}
      <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 9.5l1.4-1.4a2 2 0 0 0-2.8 0L7.5 9.5zM4.5 6.5l.7-.7a4 4 0 0 1 5.6 0l.7.7a5 5 0 0 0-7 0zm-3-3l.7-.7a8 8 0 0 1 11.3 0l.7.7a9 9 0 0 0-12.7 0z"/></svg>
      {/* battery */}
      <svg width="25" height="11" viewBox="0 0 25 11" fill="none"><rect x="0.5" y="0.5" width="22" height="10" rx="2.5" stroke="currentColor" opacity="0.5"/><rect x="2" y="2" width="18" height="7" rx="1.2" fill="currentColor"/><rect x="23" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor" opacity="0.5"/></svg>
    </div>
  </div>
);

const Frame = ({ label, hint, children }) => (
  <div className="flex flex-col items-center gap-4 flex-none">
    <div className="text-center">
      <div className="mono text-[10px] tracking-[0.25em] text-white/40 mb-1">{label.split(' ')[0]}</div>
      <div className="serif text-2xl text-white">{label.split(' ').slice(1).join(' ')}</div>
      {hint && <div className="text-[11px] text-white/40 mt-0.5">{hint}</div>}
    </div>
    <div className="iphone">
      <div className="iphone-screen">
        <StatusBar/>
        {children}
        <div className="home-indicator"/>
      </div>
    </div>
  </div>
);

const TabBar = ({ active }) => {
  const tabs = [
    { k: 'home', label: 'Главная', Icon: IconHome },
    { k: 'catalog', label: 'Каталог', Icon: IconGrid },
    { k: 'create', label: 'Создать', Icon: IconPlus, primary: true },
    { k: 'chat', label: 'Сообщения', Icon: IconMessage, badge: 2 },
    { k: 'profile', label: 'Профиль', Icon: IconUser },
  ];
  return (
    <div className="absolute bottom-0 left-0 right-0 pb-7 pt-2 px-2 border-t hairline" style={{ background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(20px)' }}>
      <div className="flex justify-around">
        {tabs.map(t => {
          const isActive = t.k === active;
          if (t.primary) return (
            <button key={t.k} className="flex flex-col items-center gap-1 relative">
              <div className="w-10 h-10 grid place-items-center rounded-full" style={{ background: 'var(--text)' }}>
                <t.Icon size={18} stroke={2.4} className="text-white"/>
              </div>
              <span className="text-[10px]" style={{ color: 'var(--muted)' }}>{t.label}</span>
            </button>
          );
          return (
            <button key={t.k} className="flex flex-col items-center gap-1 px-3 pt-1.5 relative">
              <t.Icon size={20} stroke={isActive?2.2:1.6} style={{ color: isActive?'var(--text)':'var(--muted)' }}/>
              <span className="text-[10px]" style={{ color: isActive?'var(--text)':'var(--muted)', fontWeight: isActive?500:400 }}>{t.label}</span>
              {t.badge && <span className="absolute top-0 right-1 mono text-[9px] px-1 rounded-full" style={{ background: 'var(--gold)', color: 'white' }}>{t.badge}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// === SCREEN 1 — HOME ===
const HomeMobile = () => (
  <div className="scroll-area" style={{ height: 'calc(100% - 44px - 88px)' }}>
    {/* Search row */}
    <div className="px-5 pt-3 pb-4 flex items-center gap-3 sticky top-0 z-10" style={{ background: 'var(--bg)' }}>
      <div className="flex-1 relative">
        <IconSearch size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }}/>
        <input className="w-full pl-9 pr-3 py-2.5 text-sm bg-transparent border hairline" placeholder="Найти часы..."/>
      </div>
      <button className="relative w-10 h-10 grid place-items-center border hairline">
        <IconBell size={17}/>
        <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--gold)' }}/>
      </button>
    </div>

    {/* Hero */}
    <div className="px-5 pb-5">
      <div className="text-[10px] mono uppercase tracking-[0.25em] mb-2.5" style={{ color: 'var(--muted)' }}>ВТОРИЧНЫЙ РЫНОК · РОССИЯ</div>
      <h1 className="serif text-[34px] leading-[1.05]">
        Вторичный рынок часов с гарантией <em className="gold not-italic">подлинности</em>.
      </h1>
      <button className="mt-4 px-5 py-2.5 text-sm tracking-wide flex items-center gap-2" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
        Открыть каталог <IconArrowRight size={13}/>
      </button>
    </div>

    {/* Trust badges row, compressed */}
    <div className="border-y hairline grid grid-cols-2 divide-x divide-y divide-stone-200">
      {[
        ['Проверка модуля', IconCamera],
        ['AI-валидация', IconSparkles],
        ['Ручная модерация', IconCheckDouble],
        ['4-eyes для продавцов', IconShield],
      ].map(([t, Icon], i) => (
        <div key={i} className="px-4 py-3 flex items-center gap-2.5" style={{ background: 'var(--card)' }}>
          <Icon size={14} className="gold"/>
          <span className="text-[11px] leading-tight">{t}</span>
        </div>
      ))}
    </div>

    {/* Fresh lots carousel */}
    <div className="pt-6 pb-1">
      <div className="px-5 flex items-end justify-between mb-3">
        <div>
          <div className="text-[10px] mono uppercase tracking-[0.2em]" style={{ color: 'var(--muted)' }}>СВЕЖИЕ ЛОТЫ</div>
          <div className="serif text-2xl mt-0.5">142 новых</div>
        </div>
        <button className="text-xs flex items-center gap-1" style={{ color: 'var(--muted)' }}>Все <IconArrowRight size={11}/></button>
      </div>
      <div className="overflow-x-auto pl-5" style={{ scrollbarWidth: 'none' }}>
        <div className="flex gap-3 pb-3 pr-5">
          {LISTINGS.slice(0, 4).map(l => <MobileCard key={l.id} listing={l}/>)}
        </div>
      </div>
    </div>

    {/* Brands grid 2x3 */}
    <div className="px-5 mt-4 mb-8">
      <div className="text-[10px] mono uppercase tracking-[0.2em] mb-3" style={{ color: 'var(--muted)' }}>ПОПУЛЯРНЫЕ БРЕНДЫ</div>
      <div className="grid grid-cols-2 gap-px" style={{ background: 'var(--border)' }}>
        {['Rolex','Omega','Patek Philippe','Audemars Piguet','Tudor','IWC'].map(b => (
          <div key={b} className="px-4 py-5 flex items-center justify-between" style={{ background: 'var(--card)' }}>
            <span className="serif text-base">{b}</span>
            <IconChevronRight size={13} style={{ color: 'var(--muted)' }}/>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const MobileCard = ({ listing, full }) => (
  <div className={full ? 'w-full' : 'w-[180px] flex-none'} style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
    <WatchTile listing={listing} ratio={1} padding="p-5"/>
    <div className="p-2.5">
      <div className="flex items-center gap-1 mb-1">
        {listing.badges.map(b => <Badge key={b} kind={b} compact/>)}
      </div>
      <div className="text-[10px] mono uppercase" style={{ color: 'var(--muted)' }}>{listing.brand}</div>
      <div className="serif text-base leading-tight truncate">{listing.model}</div>
      <div className="serif text-base mt-1.5">{fmt(listing.price)}</div>
      <div className="text-[10px] mt-1 flex items-center gap-1" style={{ color: 'var(--muted)' }}>
        <IconMapPin size={9}/> {listing.city} · {listing.timeAgo}
      </div>
    </div>
  </div>
);

// === SCREEN 2 — CATALOG ===
const CatalogMobile = () => (
  <div className="scroll-area" style={{ height: 'calc(100% - 44px - 88px)' }}>
    {/* Sticky search/filter */}
    <div className="px-4 pt-3 pb-3 sticky top-0 z-10 border-b hairline" style={{ background: 'var(--bg)' }}>
      <div className="flex items-center gap-2">
        <div className="flex-1 relative">
          <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }}/>
          <input className="w-full pl-9 pr-3 py-2 text-sm bg-transparent border hairline" placeholder="Поиск..."/>
        </div>
        <button className="relative px-3 py-2 border hairline flex items-center gap-1.5 text-xs">
          <IconSliders size={13}/> Фильтры
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 absolute top-1 right-1"/>
        </button>
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <button className="text-xs flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
          По дате · Сначала новые <IconChevronDown size={11}/>
        </button>
        <span className="text-[11px] mono uppercase tracking-wider" style={{ color: 'var(--muted)' }}>248 ЛОТОВ</span>
      </div>
      {/* active filter pills */}
      <div className="mt-2.5 flex gap-1.5 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        <Pill>Rolex <IconX size={10}/></Pill>
        <Pill>Отличное <IconX size={10}/></Pill>
        <Pill>200К — 2М <IconX size={10}/></Pill>
        <Pill tone="muted">Москва</Pill>
      </div>
    </div>

    {/* 2-col grid */}
    <div className="px-4 pt-4 pb-6 grid grid-cols-2 gap-2.5">
      {LISTINGS.slice(0, 6).map(l => <MobileCard key={l.id} listing={l} full/>)}
    </div>
  </div>
);

// === SCREEN 3 — LISTING DETAIL ===
const ListingMobile = () => {
  const l = LISTINGS[2];
  return (
    <div className="relative" style={{ height: 'calc(100% - 44px)' }}>
      <div className="scroll-area pb-24" style={{ height: '100%' }}>
        {/* Photo with overlay actions */}
        <div className="relative">
          <WatchTile listing={l} ratio={1} padding="p-12" label={`ЛОТ № 0440`}/>
          <button className="absolute top-3 left-3 w-9 h-9 grid place-items-center rounded-full bg-white/95 shadow-sm">
            <IconArrowLeft size={16}/>
          </button>
          <div className="absolute top-3 right-3 flex gap-2">
            <button className="w-9 h-9 grid place-items-center rounded-full bg-white/95 shadow-sm"><IconShare size={15}/></button>
            <button className="w-9 h-9 grid place-items-center rounded-full bg-white/95 shadow-sm"><IconHeart size={15}/></button>
          </div>
          {/* photo dots */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
            {[0,1,2,3,4].map(i => (
              <span key={i} className={i===0?'w-5':'w-1.5'} style={{ height: 6, borderRadius: 3, background: i===0?'var(--text)':'rgba(15,23,42,0.3)' }}/>
            ))}
          </div>
        </div>

        {/* Title */}
        <div className="px-5 pt-5 pb-4">
          <div className="text-[10px] mono uppercase tracking-wider" style={{ color: 'var(--muted)' }}>{l.brand}</div>
          <h2 className="serif text-3xl leading-tight">{l.model}</h2>
          <div className="text-xs mt-1" style={{ color: 'var(--muted)' }}>REF. {l.ref} · {l.year} · {l.condition}</div>
          <div className="flex items-baseline gap-2 mt-3">
            <div className="serif text-3xl">{fmt(l.price)}</div>
            <Pill tone="gold">Торг уместен</Pill>
          </div>
        </div>

        {/* Verification badges */}
        <div className="px-5 pb-4 flex flex-wrap gap-1.5">
          {l.badges.map(b => <Badge key={b} kind={b}/>)}
        </div>

        {/* Description preview */}
        <div className="px-5 py-4 border-y hairline">
          <div className="text-[10px] mono uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>ОПИСАНИЕ</div>
          <p className="text-sm leading-relaxed line-clamp-2">
            {l.desc} Часы хранились в домашней коллекции, носились эпизодически.
          </p>
          <button className="mt-2 text-xs underline" style={{ color: 'var(--text)' }}>Читать полностью</button>
        </div>

        {/* Seller card */}
        <div className="px-5 py-4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full grid place-items-center mono text-xs" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
            HH
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <div className="text-sm font-medium">{l.seller.name}</div>
              <span className="mono text-[9px] tracking-wider gold border border-amber-600/40 px-1">PREMIUM</span>
            </div>
            <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>На сайте с {l.seller.since} · {l.city}</div>
          </div>
          <div className="flex items-center gap-1 text-xs"><IconStar size={12} className="text-amber-500"/> {l.seller.rating}</div>
        </div>

        {/* Stats row */}
        <div className="mx-5 mb-4 grid grid-cols-3 border hairline divide-x divide-stone-200 text-center text-[11px]">
          <div className="py-2.5"><div className="serif text-base">{l.views}</div><div className="mono uppercase tracking-wider mt-0.5" style={{ color: 'var(--muted)' }}>ПРОСМОТРОВ</div></div>
          <div className="py-2.5"><div className="serif text-base">{l.faves}</div><div className="mono uppercase tracking-wider mt-0.5" style={{ color: 'var(--muted)' }}>В ИЗБРАННОМ</div></div>
          <div className="py-2.5"><div className="serif text-base">{l.dialogs}</div><div className="mono uppercase tracking-wider mt-0.5" style={{ color: 'var(--muted)' }}>ДИАЛОГОВ</div></div>
        </div>
      </div>

      {/* Fixed bottom CTAs */}
      <div className="absolute bottom-0 left-0 right-0 pt-3 pb-7 px-4 border-t hairline grid grid-cols-2 gap-2"
        style={{ background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(16px)' }}>
        <button className="py-3 text-sm tracking-wide" style={{ background: 'var(--text)', color: 'var(--bg)' }}>Написать</button>
        <button className="py-3 text-sm tracking-wide border hairline">Забронировать</button>
      </div>
    </div>
  );
};

// === SCREEN 4 — CHAT ===
const ChatMobile = () => {
  const l = LISTINGS[0];
  return (
    <div className="relative" style={{ height: 'calc(100% - 44px)' }}>
      {/* Header */}
      <div className="px-3 pt-3 pb-3 border-b hairline flex items-center gap-2.5" style={{ background: 'var(--bg)' }}>
        <button><IconArrowLeft size={18}/></button>
        <div className="w-9 h-9 shrink-0"><WatchTile listing={l} ratio={1} padding="p-1"/></div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium truncate">{l.brand} {l.model.split(' ')[0]}</div>
          <div className="text-[11px] mono" style={{ color: 'var(--muted)' }}>{fmt(l.price)} · {l.year}</div>
        </div>
      </div>

      {/* Messages */}
      <div className="px-4 py-4 space-y-3 scroll-area" style={{ height: 'calc(100% - 124px)', background: '#FBFAF9' }}>
        <div className="text-center text-[10px] mono tracking-wider py-1" style={{ color: 'var(--muted)' }}>СЕГОДНЯ · 10:14</div>
        {MESSAGES_C1.slice(0, 7).map((m, i) => {
          if (m.from === 'system') return (
            <div key={i} className="flex justify-center">
              <div className="text-[11px] px-3 py-2 max-w-[85%] text-center"
                style={{ background: 'rgba(196,154,58,0.12)', border: '1px solid rgba(196,154,58,0.40)', color: '#7C5510' }}>
                <IconShield size={11} className="inline mr-1 -mt-0.5"/> В диалог подключился администратор
              </div>
            </div>
          );
          const isMe = m.from === 'me';
          return (
            <div key={i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div className="max-w-[78%]">
                <div className="px-3 py-2 text-sm"
                  style={{
                    background: isMe ? '#1E293B' : 'var(--card)',
                    color: isMe ? '#FAFAF9' : 'var(--text)',
                    border: isMe ? 'none' : '1px solid var(--border)',
                    borderRadius: 14,
                    borderBottomRightRadius: isMe ? 4 : 14,
                    borderBottomLeftRadius: isMe ? 14 : 4,
                  }}>
                  {m.masked ? (
                    <div>
                      <span className="opacity-60 line-through">{m.text}</span>
                      <div className="mt-1.5 pt-1.5 border-t border-white/20 text-[10px] flex items-center gap-1">
                        <IconLock size={10}/> Контакт скрыт платформой
                      </div>
                    </div>
                  ) : m.text}
                </div>
                <div className={`mt-0.5 text-[10px] mono ${isMe ? 'text-right' : ''}`} style={{ color: 'var(--muted)' }}>{m.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="absolute bottom-0 left-0 right-0 p-3 pb-7 border-t hairline flex items-center gap-2" style={{ background: 'var(--bg)' }}>
        <button className="p-2"><IconCamera size={18}/></button>
        <input className="flex-1 px-3 py-2 text-sm border hairline bg-transparent" placeholder="Сообщение..."/>
        <button className="w-9 h-9 grid place-items-center" style={{ background: 'var(--text)', color: 'var(--bg)' }}><IconSend size={15}/></button>
      </div>
    </div>
  );
};

// === SCREEN 5 — IDENTIFY ===
const IdentifyMobile = () => (
  <div className="scroll-area" style={{ height: 'calc(100% - 44px - 88px)' }}>
    <div className="px-5 pt-5 pb-4">
      <div className="flex items-start justify-between mb-1">
        <div className="text-[10px] mono uppercase tracking-[0.25em]" style={{ color: 'var(--muted)' }}>BETA</div>
        <span className="mono text-[10px] tracking-wider px-2 py-1"
          style={{ background: 'rgba(196,154,58,0.10)', border: '1px solid rgba(196,154,58,0.45)', color: '#8C6A1A' }}>3/5 ЗАПРОСОВ</span>
      </div>
      <h2 className="serif text-[32px] leading-[1.05] mt-2">Что за часы?</h2>
      <p className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
        Сделайте фото или загрузите снимок — мы определим бренд, модель и цену вторичного рынка.
      </p>
    </div>

    {/* Big upload */}
    <div className="px-5 pb-4">
      <div className="aspect-[4/5] flex flex-col items-center justify-center gap-3 p-6"
        style={{ border: '2px dashed var(--border)', background: 'var(--card)' }}>
        <div className="w-16 h-16 grid place-items-center" style={{ background: 'var(--text)' }}>
          <IconCamera size={26} style={{ color: 'var(--bg)' }}/>
        </div>
        <div className="serif text-2xl text-center">Сфотографируйте часы</div>
        <div className="text-xs text-center max-w-[220px]" style={{ color: 'var(--muted)' }}>
          Снимите циферблат прямо, чтобы видны были стрелки и логотип
        </div>
      </div>
      <button className="w-full mt-3 py-3 border hairline text-sm flex items-center justify-center gap-2">
        <IconImage size={15}/> Из галереи
      </button>
    </div>

    {/* Recent identifications */}
    <div className="px-5 pt-2">
      <div className="text-[10px] mono uppercase tracking-[0.25em] mb-3" style={{ color: 'var(--muted)' }}>НЕДАВНИЕ ЗАПРОСЫ</div>
      <div className="border hairline" style={{ background: 'var(--card)' }}>
        {LISTINGS.slice(0, 3).map((l, i) => (
          <div key={l.id} className="flex items-center gap-3 p-2.5 border-b hairline last:border-b-0">
            <div className="w-10 h-10"><WatchTile listing={l} ratio={1} padding="p-1"/></div>
            <div className="flex-1 min-w-0">
              <div className="text-sm truncate">{l.brand} {l.model}</div>
              <div className="text-[10px] mono" style={{ color: 'var(--muted)' }}>{95 - i*7}% совпадение</div>
            </div>
            <div className="text-xs">{fmt(l.price)}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="px-5 mt-4 mb-6 flex items-start gap-2 text-[10px] mono tracking-wider p-3"
      style={{ color: 'var(--muted)', background: 'rgba(15,23,42,0.04)', border: '1px solid var(--border)' }}>
      <IconInfo size={11} className="mt-0.5 shrink-0"/>
      ИДЕНТИФИКАЦИЯ ПО ФОТО — ОЦЕНОЧНАЯ. ДЛЯ ПОДТВЕРЖДЕНИЯ ПОДЛИННОСТИ — ПОЛНАЯ ВЕРИФИКАЦИЯ ПРИ ПУБЛИКАЦИИ ЛОТА.
    </div>
  </div>
);

// === SCREEN 6 — PROFILE ===
const ProfileMobile = () => (
  <div className="scroll-area" style={{ height: 'calc(100% - 44px - 88px)' }}>
    {/* Profile header */}
    <div className="px-5 pt-5 pb-5">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 grid place-items-center serif text-xl" style={{ background: 'var(--text)', color: 'var(--bg)' }}>МК</div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <div className="serif text-xl leading-tight">moskva_chrono</div>
            <span className="mono text-[9px] tracking-wider px-1.5 py-0.5 flex items-center gap-1"
              style={{ color: '#8C6A1A', background: 'rgba(196,154,58,0.10)', border: '1px solid rgba(196,154,58,0.45)' }}>
              <IconCrown size={10}/> PREMIUM
            </span>
          </div>
          <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>Михаил К. · Москва</div>
        </div>
      </div>

      {/* Stats row */}
      <div className="mt-4 grid grid-cols-3 border hairline divide-x divide-stone-200 text-center">
        <div className="py-3"><div className="serif text-lg">12</div><div className="text-[9px] mono uppercase tracking-wider mt-0.5" style={{ color: 'var(--muted)' }}>ОБЪЯВЛЕНИЙ</div></div>
        <div className="py-3"><div className="serif text-lg">4.9</div><div className="text-[9px] mono uppercase tracking-wider mt-0.5" style={{ color: 'var(--muted)' }}>РЕЙТИНГ</div></div>
        <div className="py-3"><div className="serif text-lg">2024</div><div className="text-[9px] mono uppercase tracking-wider mt-0.5" style={{ color: 'var(--muted)' }}>НА САЙТЕ С</div></div>
      </div>
    </div>

    {/* Menu */}
    <div className="border-y hairline" style={{ background: 'var(--card)' }}>
      {[
        ['Мои объявления', null, IconTag],
        ['Мои сделки', '18', IconCheckDouble],
        ['Избранное', '12', IconHeart],
        ['Идентификации', '3 из 5', IconCamera],
        ['Уведомления', null, IconBell],
        ['Настройки', null, IconSettings],
      ].map(([t, c, Icon]) => (
        <button key={t} className="w-full flex items-center gap-4 px-5 py-4 border-b hairline last:border-b-0">
          <Icon size={17} style={{ color: 'var(--muted)' }}/>
          <span className="flex-1 text-left text-sm">{t}</span>
          {c && <span className="text-xs mono" style={{ color: 'var(--muted)' }}>{c}</span>}
          <IconChevronRight size={13} style={{ color: 'var(--muted)' }}/>
        </button>
      ))}
    </div>

    {/* Subscription teaser */}
    <div className="px-5 mt-5 mb-5">
      <div className="border hairline p-5">
        <div className="flex items-center gap-2 mb-2">
          <IconCrown size={14} className="gold"/>
          <div className="text-[10px] mono uppercase tracking-wider gold">PREMIUM</div>
        </div>
        <div className="serif text-xl leading-tight mb-1">Безлимит идентификаций и ускоренная модерация.</div>
        <div className="text-xs mb-3" style={{ color: 'var(--muted)' }}>Появится в третьем квартале 2026.</div>
        <button disabled className="w-full py-2.5 text-sm" style={{ background: 'var(--border)', color: 'var(--muted)' }}>
          Скоро будет
        </button>
      </div>
    </div>

    <div className="px-5 pb-6">
      <button className="w-full py-3 text-sm" style={{ color: 'var(--muted)' }}>Выйти</button>
    </div>
  </div>
);

// === MAIN APP ===
const FRAMES = [
  { id: 'home', label: '01 Главная', tab: 'home', Comp: HomeMobile, hint: 'Поиск · трастовые бейджи · карусель' },
  { id: 'catalog', label: '02 Каталог', tab: 'catalog', Comp: CatalogMobile, hint: '2 колонки · фильтры с дотом · сорт' },
  { id: 'listing', label: '03 Карточка лота', tab: null, Comp: ListingMobile, hint: 'Полноэкранное фото · фикс. CTA' },
  { id: 'chat', label: '04 Чат', tab: 'chat', Comp: ChatMobile, hint: 'Маскировка контакта · модератор' },
  { id: 'identify', label: '05 Что за часы?', tab: null, Comp: IdentifyMobile, hint: 'Большая зона загрузки · история' },
  { id: 'profile', label: '06 Профиль', tab: 'profile', Comp: ProfileMobile, hint: 'Premium · меню · подписка' },
];

const App = () => (
  <div className="min-h-screen w-full" style={{ background: '#1F1B16' }}>
    {/* Page header */}
    <div className="max-w-[1280px] mx-auto px-12 pt-14 pb-10 flex items-end justify-between text-white">
      <div>
        <div className="mono text-[10px] tracking-[0.3em] text-white/40 mb-3">МОБИЛЬНЫЕ ЭКРАНЫ · iOS</div>
        <h1 className="serif text-5xl leading-tight">
          Часовой&nbsp;маркетплейс <span className="gold">·</span> мобильная&nbsp;версия
        </h1>
        <p className="text-white/60 mt-3 max-w-2xl">
          Шесть ключевых экранов, единая визуальная система. Прокрутите горизонтально, чтобы увидеть весь набор.
        </p>
      </div>
      <a href="desktop.html" className="text-xs text-white/60 hover:text-white flex items-center gap-1.5 mono uppercase tracking-wider">
        <IconArrowLeft size={12}/> К десктоп-версии
      </a>
    </div>

    {/* Horizontal scrolling frames */}
    <div className="scrollx overflow-x-auto pb-16">
      <div className="flex gap-10 px-12 min-w-max">
        {FRAMES.map(f => (
          <Frame key={f.id} label={f.label} hint={f.hint}>
            <f.Comp/>
            {f.tab && <TabBar active={f.tab}/>}
          </Frame>
        ))}
      </div>
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
