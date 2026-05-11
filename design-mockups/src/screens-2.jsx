// Screens: Listing detail, Chat, Identify, Profile
const ListingDetailScreen = ({ listing, go }) => {
  const [tab, setTab] = React.useState('desc');
  const [photoIdx, setPhotoIdx] = React.useState(0);
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8">
      <div className="flex items-center gap-2 text-xs mono uppercase tracking-wider mb-6 whitespace-nowrap" style={{ color: 'var(--muted)' }}>
        <button onClick={() => go('catalog')}>КАТАЛОГ</button>
        <IconChevronRight size={11}/>
        <span>{listing.brand.toUpperCase()}</span>
        <IconChevronRight size={11}/>
        <span style={{ color: 'var(--text)' }} className="truncate">{listing.model}</span>
      </div>
      <div className="grid grid-cols-12 gap-10">
        {/* Gallery */}
        <div className="col-span-7">
          <div className="border hairline">
            <WatchTile listing={listing} ratio={1.05} padding="p-20" label={`ЛОТ № 0${438 + parseInt(listing.id.replace('l',''))}`}/>
          </div>
          <div className="grid grid-cols-5 gap-2 mt-2">
            {[0,1,2,3,4].map(i => (
              <button key={i} onClick={() => setPhotoIdx(i)} className={`border ${photoIdx===i?'border-stone-900 border-2':'hairline'}`}>
                <WatchTile listing={listing} ratio={1} padding="p-3"/>
              </button>
            ))}
          </div>
          <div className="mt-2 text-[11px] mono tracking-wider" style={{ color: 'var(--muted)' }}>
            5 ФОТО · 2 ВИДЕО · СВЕРКА СЕРИЙНИКА ВЫПОЛНЕНА 02 МАЯ
          </div>
        </div>

        {/* Right: details */}
        <div className="col-span-5">
          <div className="text-xs mono uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>{listing.brand}</div>
          <h1 className="serif text-4xl leading-tight">{listing.model}</h1>
          <div className="flex items-center gap-2 mt-2 text-sm" style={{ color: 'var(--muted)' }}>
            <span className="mono">REF. {listing.ref}</span> · <span>{listing.year} · {listing.condition}</span>
          </div>

          <div className="my-6 flex items-baseline gap-3">
            <div className="serif text-5xl">{fmt(listing.price)}</div>
            <Pill tone="gold">Торг уместен</Pill>
          </div>

          <div className="flex flex-col gap-2 mb-6">
            {listing.badges.map(b => (
              <div key={b} className="flex items-center gap-3 p-3 border hairline">
                <Badge kind={b}/>
                <span className="text-xs flex-1" style={{ color: 'var(--muted)' }}>
                  {b === 'gold' && 'Подтверждена удалённой верификацией модуля и сверкой эталонов.'}
                  {b === 'manual' && 'Объявление одобрено двумя модераторами 02 мая 2026.'}
                  {b === 'ai' && 'Фотографии прошли AI-сверку — артефактов и переснимков не выявлено.'}
                </span>
                <IconInfo size={14} style={{ color: 'var(--muted)' }}/>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 mb-6">
            <button onClick={() => go('chat')} className="flex items-center justify-center gap-2 py-4 btn-primary text-sm tracking-wide">
              <IconMessage size={16}/> Написать продавцу
            </button>
            <button className="flex items-center justify-center gap-2 py-4 btn-ghost text-sm tracking-wide">
              <IconClock size={16}/> Забронировать на 24 ч
            </button>
          </div>

          {/* Seller card */}
          <div className="p-5 border hairline">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full grid place-items-center mono text-xs" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                {listing.seller.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <div className="text-sm font-medium">{listing.seller.name}</div>
                  <span className="mono text-[10px] tracking-wider gold border border-amber-600/40 px-1.5">PREMIUM</span>
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                  На сайте с {listing.seller.since} · {listing.seller.deals} сделок · {listing.city}
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-sm">
                  <IconStar size={13} className="text-amber-500"/> {listing.seller.rating}
                </div>
                <div className="text-[11px] mono" style={{ color: 'var(--muted)' }}>23 ОТЗЫВА</div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t hairline flex items-center justify-between text-sm">
              <button className="flex items-center gap-1.5">Все лоты продавца <IconArrowRight size={13}/></button>
              <button className="flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
                <IconBookmark size={13}/> В избранное
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 border hairline divide-x divide-stone-200">
            <Stat n={listing.views} l="ПРОСМОТРОВ" Icon={IconEye}/>
            <Stat n={listing.faves} l="В ИЗБРАННОМ" Icon={IconHeart}/>
            <Stat n={listing.dialogs} l="ДИАЛОГОВ" Icon={IconMessage}/>
          </div>
        </div>
      </div>

      {/* Tabs below */}
      <div className="mt-16 border-t hairline">
        <div className="flex gap-8 border-b hairline">
          {[['desc','Описание'], ['specs','Характеристики'], ['verify','Что мы проверили'], ['delivery','Передача']].map(([k,l]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`py-4 text-sm ${tab===k ? 'tab-active' : 'opacity-60'}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="py-8 grid grid-cols-12 gap-10">
          {tab === 'desc' && (
            <>
              <div className="col-span-7 serif text-xl leading-relaxed">
                {listing.desc} Часы хранились в домашней коллекции, носились эпизодически. Все сервисные документы предоставлю на встрече.
                Браслет родной, на ходу — точность 0/+2 секунды в сутки. Готов к осмотру у часового мастера на ваш выбор.
              </div>
              <div className="col-span-5">
                <div className="text-xs mono uppercase tracking-wider mb-3" style={{ color: 'var(--muted)' }}>В КОМПЛЕКТЕ</div>
                <ul className="text-sm space-y-2">
                  {['Оригинальная коробка','Гарантийный талон','Чек сервиса','Дополнительные звенья','Polishing cloth'].map(x => (
                    <li key={x} className="flex items-center gap-2 py-2 border-b hairline">
                      <IconCheck size={14} className="gold"/> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
          {tab === 'specs' && (
            <div className="col-span-12 grid grid-cols-3 gap-x-12 gap-y-1 text-sm">
              {[
                ['Производитель', listing.brand], ['Модель', listing.model], ['Референс', listing.ref],
                ['Год выпуска', listing.year], ['Состояние', listing.condition], ['Город', listing.city],
                ['Механизм', listing.movement], ['Диаметр', listing.diameter], ['Материал корпуса', listing.material],
                ['Стекло', 'Сапфировое'], ['Водозащита', '300 м'], ['Браслет', 'Стальной, родной'],
              ].map(([k,v]) => (
                <div key={k} className="flex justify-between py-3 border-b hairline">
                  <span style={{ color: 'var(--muted)' }}>{k}</span>
                  <span className="font-medium">{v}</span>
                </div>
              ))}
            </div>
          )}
          {tab === 'verify' && (
            <div className="col-span-12 grid grid-cols-2 gap-6">
              {[
                ['Удалённая фото- и видео-сессия','Серия из 18 кадров и 2 видео в режиме реального времени.','02 МАЯ 14:22','module'],
                ['AI-сверка с эталонами','Шрифты, гравировки, фактура — совпадают с референсом 126610LN.','02 МАЯ 14:23','ai'],
                ['Сверка серийного номера','Серийник выпущен в указанный год, не в чёрных списках.','02 МАЯ 14:24','module'],
                ['Двойное одобрение','Two independent moderators · @ksa, @vsv','02 МАЯ 16:01','manual'],
              ].map(([t,d,time,kind], i) => (
                <div key={i} className="p-5 border hairline">
                  <div className="flex items-center justify-between mb-3">
                    <Badge kind={kind === 'module' ? 'gold' : kind}/>
                    <span className="mono text-[10px] tracking-wider" style={{ color: 'var(--muted)' }}>{time}</span>
                  </div>
                  <div className="serif text-lg mb-1">{t}</div>
                  <div className="text-sm" style={{ color: 'var(--muted)' }}>{d}</div>
                </div>
              ))}
            </div>
          )}
          {tab === 'delivery' && (
            <div className="col-span-7 text-sm space-y-3" style={{ color: 'var(--muted)' }}>
              <p>Платформа не участвует в передаче часов и не обрабатывает оплату. Покупатель и продавец договариваются о способе сделки самостоятельно — личная встреча, нотариальная сделка, услуга гаранта или сторонний сервис безопасной передачи.</p>
              <p>Для частых сделок мы рекомендуем использование сервиса гаранта на нейтральной территории и обязательный осмотр у независимого часовщика.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Stat = ({ n, l, Icon }) => (
  <div className="p-4 text-center">
    <Icon size={14} className="mx-auto mb-1" style={{ color: 'var(--muted)' }}/>
    <div className="serif text-xl">{n}</div>
    <div className="text-[10px] mono tracking-wider mt-0.5" style={{ color: 'var(--muted)' }}>{l}</div>
  </div>
);

const ChatScreen = ({ go }) => {
  const [activeId, setActiveId] = React.useState('c1');
  const active = CONVERSATIONS.find(c => c.id === activeId);
  const activeListing = LISTINGS.find(l => l.id === active.listingId);
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-8">
      <div className="flex items-end justify-between mb-6">
        <div>
          <div className="text-xs mono uppercase tracking-[0.25em] mb-2" style={{ color: 'var(--muted)' }}>СООБЩЕНИЯ</div>
          <h1 className="serif text-4xl">Диалоги</h1>
        </div>
        <div className="text-sm" style={{ color: 'var(--muted)' }}>5 активных · 2 непрочитанных</div>
      </div>
      <div className="grid grid-cols-12 border hairline" style={{ background: 'var(--card)', minHeight: 640 }}>
        {/* Conversations list */}
        <aside className="col-span-4 border-r hairline">
          <div className="px-4 py-3 border-b hairline">
            <div className="relative">
              <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }}/>
              <input className="w-full pl-9 pr-3 py-2 text-sm border hairline bg-transparent" placeholder="Поиск по диалогам..."/>
            </div>
          </div>
          <div className="divide-y divide-stone-200">
            {CONVERSATIONS.map(c => {
              const l = LISTINGS.find(x => x.id === c.listingId);
              const isActive = c.id === activeId;
              return (
                <button key={c.id} onClick={() => setActiveId(c.id)}
                  className="w-full flex gap-3 p-4 text-left hover:bg-black/[0.02]"
                  style={{ background: isActive ? 'rgba(15,23,42,0.04)' : 'transparent', borderLeft: isActive ? '2px solid var(--text)' : '2px solid transparent' }}>
                  <div className="w-12 h-12 shrink-0">
                    <WatchTile listing={l} ratio={1} padding="p-1.5"/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="text-sm font-medium truncate">{c.counterparty}</div>
                      <div className="text-[11px] mono shrink-0" style={{ color: 'var(--muted)' }}>{c.lastTime}</div>
                    </div>
                    <div className="text-xs truncate mt-0.5" style={{ color: 'var(--muted)' }}>
                      {l.brand} {l.model.split(' ')[0]} · {fmt(l.price)}
                    </div>
                    <div className="text-xs mt-1.5 truncate flex items-center gap-2">
                      <span className="truncate flex-1">{c.lastPreview}</span>
                      {c.unread > 0 && (
                        <span className="shrink-0 mono text-[10px] px-1.5" style={{ background: 'var(--gold)', color: 'white' }}>{c.unread}</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active conversation */}
        <section className="col-span-8 flex flex-col">
          {/* Conversation header */}
          <div className="px-6 py-4 border-b hairline flex items-center gap-4">
            <div className="w-12 h-12 shrink-0">
              <WatchTile listing={activeListing} ratio={1} padding="p-1.5"/>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs mono uppercase tracking-wider" style={{ color: 'var(--muted)' }}>{activeListing.brand}</div>
              <div className="serif text-xl truncate">{activeListing.model} · {activeListing.year}</div>
            </div>
            <div className="text-right">
              <div className="serif text-xl">{fmt(activeListing.price)}</div>
              <div className="text-xs flex items-center justify-end gap-1" style={{ color: 'var(--muted)' }}>
                {activeListing.badges.map(b => <Badge key={b} kind={b} compact/>)}
              </div>
            </div>
            <button className="ml-2 px-3 py-2 btn-ghost text-xs tracking-wide">К лоту</button>
          </div>

          {/* Messages */}
          <div className="flex-1 px-8 py-6 space-y-4 overflow-y-auto" style={{ background: '#FBFAF9' }}>
            <div className="text-center text-[11px] mono tracking-wider py-2" style={{ color: 'var(--muted)' }}>
              ДИАЛОГ ОТКРЫТ 02 МАЯ 2026 · 10:14
            </div>
            {MESSAGES_C1.map((m, i) => {
              if (m.from === 'system') {
                return (
                  <div key={i} className="flex justify-center">
                    <div className="text-xs px-4 py-2 max-w-md text-center" style={{ background: 'rgba(196,154,58,0.10)', border: '1px solid rgba(196,154,58,0.40)', color: '#7C5510' }}>
                      <IconShield size={12} className="inline mr-1.5 -mt-0.5"/> {m.text}
                    </div>
                  </div>
                );
              }
              const isMe = m.from === 'me';
              return (
                <div key={i} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-[70%]">
                    <div className={`px-4 py-2.5 text-sm ${m.masked ? 'relative' : ''}`}
                      style={{
                        background: isMe ? 'var(--text)' : 'var(--card)',
                        color: isMe ? 'var(--bg)' : 'var(--text)',
                        border: isMe ? 'none' : '1px solid var(--border)'
                      }}>
                      {m.masked ? (
                        <div>
                          <span className="opacity-60 line-through">{m.text}</span>
                          <div className="mt-1.5 pt-1.5 border-t border-white/20 text-[11px] flex items-center gap-1.5">
                            <IconLock size={11}/> Контакт автоматически скрыт платформой
                          </div>
                        </div>
                      ) : m.text}
                    </div>
                    <div className={`mt-1 text-[10px] mono tracking-wider ${isMe ? 'text-right' : ''}`} style={{ color: 'var(--muted)' }}>
                      {m.time}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input */}
          <div className="border-t hairline p-4 flex items-end gap-2" style={{ background: 'var(--card)' }}>
            <button className="p-2.5 hover:bg-black/5"><IconPaperclip size={16}/></button>
            <button className="p-2.5 hover:bg-black/5"><IconImage size={16}/></button>
            <textarea rows="1" placeholder="Написать сообщение..." className="flex-1 px-3 py-2.5 text-sm resize-none border hairline bg-transparent"/>
            <button className="p-2.5 btn-primary"><IconSend size={16}/></button>
          </div>
        </section>
      </div>
      <p className="text-[11px] mono tracking-wider mt-4" style={{ color: 'var(--muted)' }}>
        ВНИМАНИЕ · НОМЕРА ТЕЛЕФОНОВ И ССЫЛКИ ПРОВЕРЯЮТСЯ И МАСКИРУЮТСЯ АВТОМАТИЧЕСКИ. ПЛОЩАДКА НЕ УЧАСТВУЕТ В ПЕРЕДАЧЕ ДЕНЕГ.
      </p>
    </div>
  );
};

window.ListingDetailScreen = ListingDetailScreen;
window.ChatScreen = ChatScreen;
