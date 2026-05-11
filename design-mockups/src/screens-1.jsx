// Screens: Home, Catalog, Listing detail
const HomeScreen = ({ go, listings }) => (
  <div>
    {/* Hero */}
    <section className="border-b hairline">
      <div className="max-w-[1280px] mx-auto px-8 py-20 grid grid-cols-12 gap-8 items-center">
        <div className="col-span-7">
          <div className="text-xs mono uppercase tracking-[0.25em] mb-6" style={{ color: 'var(--muted)' }}>
            ВТОРИЧНЫЙ РЫНОК · ВЕРИФИКАЦИЯ · РОССИЯ
          </div>
          <h1 className="serif text-[72px] leading-[1.02] tracking-tight">
            Вторичный рынок часов<br/>
            с гарантией <em className="gold not-italic">подлинности</em>.
          </h1>
          <p className="mt-7 text-lg max-w-xl" style={{ color: 'var(--muted)' }}>
            Каждый лот проходит удалённую верификацию подлинности перед публикацией. Связь с продавцом — через защищённый чат. Передача и оплата — между вами.
          </p>
          <div className="mt-9 flex items-center gap-3">
            <button onClick={() => go('catalog')} className="px-6 py-3.5 btn-primary text-sm tracking-wide">
              Открыть каталог
            </button>
            <button onClick={() => go('identify')} className="px-6 py-3.5 btn-ghost text-sm tracking-wide flex items-center gap-2">
              <IconCamera size={16}/> Что за часы по фото
            </button>
          </div>
          <div className="mt-12 flex items-center gap-8 text-xs mono uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
            <span>1 248 ЛОТОВ</span>
            <span className="w-px h-3" style={{ background: 'var(--border)' }}/>
            <span>312 ПРОДАВЦОВ</span>
            <span className="w-px h-3" style={{ background: 'var(--border)' }}/>
            <span>4-EYES МОДЕРАЦИЯ</span>
          </div>
        </div>
        <div className="col-span-5">
          <div className="relative" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <WatchTile listing={listings[2]} ratio={0.94} padding="p-12" label="ЛОТ № 0438" />
            <div className="p-5 border-t hairline flex items-center justify-between">
              <div>
                <div className="text-xs mono uppercase" style={{ color: 'var(--muted)' }}>{listings[2].brand}</div>
                <div className="serif text-xl">{listings[2].model}</div>
              </div>
              <div className="text-right">
                <div className="serif text-xl">{fmt(listings[2].price)}</div>
                <div className="text-xs" style={{ color: 'var(--muted)' }}>{listings[2].year} · {listings[2].city}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Trust badges row */}
    <section className="border-b hairline">
      <div className="max-w-[1280px] mx-auto px-8 py-12 grid grid-cols-4 gap-0">
        {[
          { Icon: IconCamera, n: '01', t: 'Проверка модуля', d: 'Удалённая фото- и видео-сессия с продавцом перед публикацией.' },
          { Icon: IconSparkles, n: '02', t: 'AI-валидация', d: 'Сверка по эталонам референсов и анализ артефактов фотографий.' },
          { Icon: IconCheckDouble, n: '03', t: 'Ручная модерация', d: 'Эксперт проверяет каждое объявление перед публикацией.' },
          { Icon: IconShield, n: '04', t: '4-eyes для продавцов', d: 'Право публикации даётся только после двух независимых одобрений.' },
        ].map((it, i) => (
          <div key={i} className={`px-7 py-2 ${i ? 'border-l hairline' : ''}`}>
            <div className="flex items-center gap-2 mb-3">
              <span className="mono text-[11px] tracking-wider" style={{ color: 'var(--muted)' }}>{it.n}</span>
              <div className="flex-1 h-px" style={{ background: 'var(--border)' }}/>
              <it.Icon size={16} className="gold"/>
            </div>
            <div className="serif text-xl mb-2 leading-tight">{it.t}</div>
            <div className="text-sm" style={{ color: 'var(--muted)' }}>{it.d}</div>
          </div>
        ))}
      </div>
    </section>

    {/* Fresh lots */}
    <section className="max-w-[1280px] mx-auto px-8 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="text-xs mono uppercase tracking-[0.25em] mb-2" style={{ color: 'var(--muted)' }}>ОБНОВЛЕНО · 8 МАЯ</div>
          <h2 className="serif text-4xl">Свежие лоты</h2>
        </div>
        <button onClick={() => go('catalog')} className="text-sm flex items-center gap-1.5 hover:gap-2.5 transition-all">
          Все 1 248 лотов <IconArrowRight size={14}/>
        </button>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {listings.slice(0, 6).map(l => <ListingCard key={l.id} listing={l} onClick={() => go('listing', l.id)} />)}
      </div>
    </section>

    {/* Brands grid */}
    <section className="border-t hairline">
      <div className="max-w-[1280px] mx-auto px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="serif text-4xl">Популярные бренды</h2>
          <span className="text-sm" style={{ color: 'var(--muted)' }}>На площадке: 47 марок</span>
        </div>
        <div className="grid grid-cols-6">
          {['Rolex','Omega','Audemars Piguet','Patek Philippe','Tudor','IWC','Breitling','Cartier','Grand Seiko','Longines','Tag Heuer','Zenith'].map((b, i) => (
            <button key={b}
              className={`aspect-square flex flex-col items-center justify-center hover:bg-black/[0.02] transition-colors ${i % 6 !== 0 ? 'border-l' : ''} ${i >= 6 ? 'border-t' : ''} hairline`}>
              <span className="serif text-2xl mb-1">{b}</span>
              <span className="text-xs mono" style={{ color: 'var(--muted)' }}>{12 + i*7} лотов</span>
            </button>
          ))}
        </div>
      </div>
    </section>

    {/* Editorial wedge */}
    <section className="border-t hairline" style={{ background: '#F5F5F4' }}>
      <div className="max-w-[1280px] mx-auto px-8 py-20 grid grid-cols-12 gap-12 items-center">
        <div className="col-span-5">
          <div className="text-xs mono uppercase tracking-[0.25em] mb-5" style={{ color: 'var(--muted)' }}>МЕТОДИКА</div>
          <h3 className="serif text-5xl leading-[1.05] mb-6">
            Подлинность — не обещание, а&nbsp;процесс из четырёх шагов.
          </h3>
          <p style={{ color: 'var(--muted)' }} className="mb-7">
            Мы не покупаем часы и не храним их. Но прежде чем лот появится в каталоге — он проходит верификацию модуля,&nbsp;AI-сверку и две независимые проверки экспертами.
          </p>
          <button className="px-5 py-3 btn-ghost text-sm tracking-wide">Как мы проверяем</button>
        </div>
        <div className="col-span-7">
          <div className="grid grid-cols-2 gap-px" style={{ background: 'var(--border)' }}>
            {[
              ['Фото- и видео-сессия','Серия снимков под нашими ракурсами в реальном времени.'],
              ['Сверка серийного номера','По открытым и закрытым реестрам, доступ через партнёров.'],
              ['Сверка с эталонами','AI-анализ типографики, шрифтов, гравировок, фактуры металлов.'],
              ['Двойное одобрение','Решение принимают два независимых эксперта.'],
            ].map(([t, d], i) => (
              <div key={i} className="p-7" style={{ background: 'var(--card)' }}>
                <div className="mono text-xs tracking-widest gold mb-2">0{i+1}</div>
                <div className="serif text-2xl mb-2">{t}</div>
                <div className="text-sm" style={{ color: 'var(--muted)' }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

const CatalogScreen = ({ go, listings }) => {
  const [view, setView] = React.useState('grid');
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-10">
      <div className="flex items-end justify-between mb-8">
        <div>
          <div className="text-xs mono uppercase tracking-[0.25em] mb-2" style={{ color: 'var(--muted)' }}>КАТАЛОГ</div>
          <h1 className="serif text-5xl whitespace-nowrap">Все часы</h1>
        </div>
        <div className="text-sm" style={{ color: 'var(--muted)' }}>1 248 лотов · 47 брендов</div>
      </div>
      <div className="grid grid-cols-12 gap-8">
        {/* Filters sidebar */}
        <aside className="col-span-3 sticky top-20 self-start">
          <div className="border hairline">
            <FilterSection title="Бренд" defaultOpen>
              {['Rolex','Omega','Audemars Piguet','Patek Philippe','Tudor','IWC','Breitling','Cartier'].map((b, i) => (
                <label key={b} className="flex items-center justify-between text-sm py-1.5 cursor-pointer">
                  <span className="flex items-center gap-2.5">
                    <input type="checkbox" defaultChecked={i < 2} className="accent-stone-900"/>
                    {b}
                  </span>
                  <span className="mono text-[11px]" style={{ color: 'var(--muted)' }}>{12 + i*7}</span>
                </label>
              ))}
              <button className="text-xs mt-2" style={{ color: 'var(--muted)' }}>+ показать все 47</button>
            </FilterSection>
            <FilterSection title="Цена">
              <div className="flex gap-2 mb-3">
                <input className="w-full px-3 py-2 text-sm border hairline bg-transparent" defaultValue="200 000"/>
                <input className="w-full px-3 py-2 text-sm border hairline bg-transparent" defaultValue="8 000 000"/>
              </div>
              <div className="relative h-1" style={{ background: 'var(--border)' }}>
                <div className="absolute h-1" style={{ left: '12%', right: '20%', background: 'var(--text)' }}/>
                <div className="absolute w-3 h-3 rounded-full" style={{ left: '11%', top: -4, background: 'var(--text)' }}/>
                <div className="absolute w-3 h-3 rounded-full" style={{ right: '19%', top: -4, background: 'var(--text)' }}/>
              </div>
              <div className="flex justify-between mt-2 text-[11px] mono" style={{ color: 'var(--muted)' }}>
                <span>0 ₽</span><span>10 М ₽</span>
              </div>
            </FilterSection>
            <FilterSection title="Состояние">
              {['Новое','Отличное','Очень хорошее','Хорошее','Удовлетворительное'].map((s, i) => (
                <label key={s} className="flex items-center gap-2.5 text-sm py-1.5">
                  <input type="checkbox" defaultChecked={i === 1} className="accent-stone-900"/>{s}
                </label>
              ))}
            </FilterSection>
            <FilterSection title="Тип механизма">
              {['Автоподзавод','Ручной завод','Кварц','Spring Drive'].map(s => (
                <label key={s} className="flex items-center gap-2.5 text-sm py-1.5">
                  <input type="checkbox" className="accent-stone-900"/>{s}
                </label>
              ))}
            </FilterSection>
            <FilterSection title="Уровень проверки">
              <label className="flex items-center gap-2.5 text-sm py-1.5">
                <input type="checkbox" defaultChecked className="accent-stone-900"/>
                <Badge kind="gold" compact/> Подлинность подтверждена
              </label>
              <label className="flex items-center gap-2.5 text-sm py-1.5">
                <input type="checkbox" defaultChecked className="accent-stone-900"/>
                <Badge kind="manual" compact/> Проверено вручную
              </label>
              <label className="flex items-center gap-2.5 text-sm py-1.5">
                <input type="checkbox" className="accent-stone-900"/>
                <Badge kind="ai" compact/> Проверено AI
              </label>
            </FilterSection>
            <FilterSection title="Город">
              {['Москва','Санкт-Петербург','Екатеринбург','Казань','Новосибирск'].map(c => (
                <label key={c} className="flex items-center gap-2.5 text-sm py-1.5">
                  <input type="checkbox" className="accent-stone-900"/>{c}
                </label>
              ))}
            </FilterSection>
          </div>
          <button className="w-full mt-3 py-2.5 text-sm" style={{ color: 'var(--muted)' }}>
            Сбросить все фильтры
          </button>
        </aside>

        {/* Listings */}
        <section className="col-span-9">
          <div className="flex items-center justify-between border-y hairline py-3 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <Pill>Бренд: Rolex <IconX size={11}/></Pill>
              <Pill>Бренд: Omega <IconX size={11}/></Pill>
              <Pill>Состояние: Отличное <IconX size={11}/></Pill>
              <Pill tone="muted">Подлинность подтверждена</Pill>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs mono uppercase" style={{ color: 'var(--muted)' }}>{listings.length} ИЗ 1 248</span>
              <div className="flex border hairline">
                <button onClick={() => setView('grid')} className={`p-1.5 ${view==='grid'?'bg-stone-900 text-white':''}`}><IconGrid size={14}/></button>
                <button onClick={() => setView('list')} className={`p-1.5 ${view==='list'?'bg-stone-900 text-white':''}`}><IconSliders size={14}/></button>
              </div>
              <button className="text-sm flex items-center gap-1.5 px-3 py-1.5 border hairline">
                По дате · Сначала новые <IconChevronDown size={13}/>
              </button>
            </div>
          </div>
          <div className={view==='grid' ? 'grid grid-cols-3 gap-6' : 'flex flex-col gap-3'}>
            {listings.map(l => (
              view === 'grid'
                ? <ListingCard key={l.id} listing={l} onClick={() => go('listing', l.id)} />
                : <ListingRow key={l.id} listing={l} onClick={() => go('listing', l.id)} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <button className="px-6 py-3 btn-ghost text-sm">Показать ещё 24 лота</button>
          </div>
        </section>
      </div>
    </div>
  );
};

const FilterSection = ({ title, children, defaultOpen }) => {
  const [open, setOpen] = React.useState(defaultOpen ?? true);
  return (
    <div className="border-b hairline last:border-b-0">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-4 py-3.5">
        <span className="text-sm font-medium">{title}</span>
        <IconChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }}/>
      </button>
      {open && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
};

const ListingRow = ({ listing, onClick }) => (
  <button onClick={onClick} className="text-left flex gap-5 p-3 card-hover" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
    <div className="w-32 shrink-0">
      <WatchTile listing={listing} ratio={1} padding="p-3"/>
    </div>
    <div className="flex-1 py-2 flex flex-col">
      <div className="flex items-center gap-2 mb-1">
        {listing.badges.map(b => <Badge key={b} kind={b} compact/>)}
      </div>
      <div className="text-xs mono uppercase" style={{ color: 'var(--muted)' }}>{listing.brand}</div>
      <div className="serif text-xl">{listing.model} <span className="opacity-60">· {listing.year}</span></div>
      <div className="text-xs mt-auto" style={{ color: 'var(--muted)' }}>{listing.city} · {listing.seller.name}</div>
    </div>
    <div className="flex flex-col items-end justify-between py-2">
      <div className="serif text-2xl">{fmt(listing.price)}</div>
      <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--muted)' }}>
        <IconEye size={12}/> {listing.views} <IconHeart size={12}/> {listing.faves}
      </div>
    </div>
  </button>
);

window.HomeScreen = HomeScreen;
window.CatalogScreen = CatalogScreen;
window.FilterSection = FilterSection;
