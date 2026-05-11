// Identify & Profile screens + main App router
const IdentifyScreen = () => {
  const [state, setState] = React.useState('idle'); // idle | uploaded | result
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-12">
      <div className="grid grid-cols-12 gap-12">
        <div className="col-span-5 sticky top-24 self-start">
          <div className="text-xs mono uppercase tracking-[0.25em] mb-4" style={{ color: 'var(--muted)' }}>
            ИДЕНТИФИКАЦИЯ · BETA
          </div>
          <h1 className="serif text-6xl leading-[1.02]">
            Узнайте,<br/>что за часы<br/>по фото.
          </h1>
          <p className="mt-7 text-lg" style={{ color: 'var(--muted)' }}>
            Загрузите снимок — мы сверим его с базой более 18 000 референсов и подскажем бренд, модель, год выпуска и текущую цену вторичного рынка.
          </p>

          <div className="mt-10 space-y-3 text-sm">
            {[
              'Работает на любом ракурсе циферблата',
              'Учитывает гравировки задней крышки и застёжки',
              'Показывает топ-3 наиболее вероятных модели',
            ].map(x => (
              <div key={x} className="flex items-center gap-3">
                <div className="w-1 h-1 rounded-full bg-amber-500"/>
                <span>{x}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-2 text-[11px] mono tracking-wider px-3 py-2.5"
            style={{ color: 'var(--muted)', background: 'rgba(15,23,42,0.04)', border: '1px solid var(--border)' }}>
            <IconInfo size={13}/>
            ИДЕНТИФИКАЦИЯ ПО ФОТО — ОЦЕНОЧНАЯ. ДЛЯ ПОДТВЕРЖДЕНИЯ ПОДЛИННОСТИ — ПОЛНАЯ ВЕРИФИКАЦИЯ ПРИ ПУБЛИКАЦИИ ЛОТА.
          </div>
        </div>

        <div className="col-span-7">
          {/* Upload zone */}
          <div className="border hairline" style={{ background: 'var(--card)' }}>
            <div className="px-6 py-4 border-b hairline flex items-center justify-between">
              <span className="text-sm">Шаг 1 — загрузите фото</span>
              <Pill tone="muted">
                <IconSparkles size={11} className="gold"/> Осталось 3 из 5 запросов
              </Pill>
            </div>
            <div className="p-12">
              {state === 'idle' && (
                <button onClick={() => setState('result')}
                  className="w-full aspect-[4/3] flex flex-col items-center justify-center gap-3 hover:bg-black/[0.02] transition-colors"
                  style={{ border: '2px dashed var(--border)' }}>
                  <div className="w-14 h-14 grid place-items-center" style={{ background: 'var(--text)' }}>
                    <IconCamera size={22} style={{ color: 'var(--bg)' }}/>
                  </div>
                  <div className="serif text-2xl">Перетащите фото сюда</div>
                  <div className="text-sm" style={{ color: 'var(--muted)' }}>или <span className="underline">выберите файл</span> · JPG, PNG, HEIC, до 20 МБ</div>
                </button>
              )}
              {state === 'result' && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-5">
                    <div className="border hairline">
                      <WatchTile listing={LISTINGS[0]} ratio={1.05} padding="p-8" label="UPLOAD-0042"/>
                    </div>
                    <button onClick={() => setState('idle')} className="mt-3 text-xs flex items-center gap-1.5" style={{ color: 'var(--muted)' }}>
                      <IconX size={11}/> Загрузить другое фото
                    </button>
                  </div>
                  <div className="col-span-7">
                    {/* Top-1 */}
                    <div className="text-xs mono uppercase tracking-wider mb-3" style={{ color: 'var(--muted)' }}>СОВПАДЕНИЕ № 1 · 94%</div>
                    <div className="serif text-3xl leading-tight">Rolex Submariner Date</div>
                    <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>REF. 126610LN · ~2020–2024 · Сталь, чёрный безель</div>
                    <div className="my-4 h-1.5 w-full" style={{ background: 'var(--border)' }}>
                      <div className="h-full bg-emerald-600" style={{ width: '94%' }}/>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
                      <div className="flex justify-between py-2 border-b hairline">
                        <span style={{ color: 'var(--muted)' }}>Цена на платформе</span>
                        <span className="font-medium">от 1 200 000 ₽</span>
                      </div>
                      <div className="flex justify-between py-2 border-b hairline">
                        <span style={{ color: 'var(--muted)' }}>Активных лотов</span>
                        <span className="font-medium">14</span>
                      </div>
                      <div className="flex justify-between py-2 border-b hairline">
                        <span style={{ color: 'var(--muted)' }}>Медианная цена</span>
                        <span className="font-medium">1 380 000 ₽</span>
                      </div>
                      <div className="flex justify-between py-2 border-b hairline">
                        <span style={{ color: 'var(--muted)' }}>Тренд за 6 мес</span>
                        <span className="font-medium text-emerald-600">+4.2%</span>
                      </div>
                    </div>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button className="py-3 btn-primary text-sm tracking-wide">Продать эти часы</button>
                      <button className="py-3 btn-ghost text-sm tracking-wide">Найти такие на платформе</button>
                    </div>
                  </div>

                  {/* Alternatives */}
                  <div className="col-span-12 mt-3 pt-6 border-t hairline">
                    <div className="text-xs mono uppercase tracking-wider mb-4" style={{ color: 'var(--muted)' }}>ДРУГИЕ ВЕРОЯТНЫЕ СОВПАДЕНИЯ</div>
                    <div className="grid grid-cols-2 gap-3">
                      {[[LISTINGS[5], 71], [LISTINGS[3], 38]].map(([l, conf]) => (
                        <div key={l.id} className="flex items-center gap-4 p-3 border hairline">
                          <div className="w-16 shrink-0"><WatchTile listing={l} ratio={1} padding="p-2"/></div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs mono" style={{ color: 'var(--muted)' }}>СОВПАДЕНИЕ {conf}%</div>
                            <div className="serif text-base truncate">{l.brand} {l.model}</div>
                            <div className="text-xs" style={{ color: 'var(--muted)' }}>от {fmt(Math.round(l.price * 0.9))}</div>
                          </div>
                          <IconChevronRight size={14} style={{ color: 'var(--muted)' }}/>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* History */}
          <div className="mt-6 border hairline" style={{ background: 'var(--card)' }}>
            <div className="px-6 py-4 border-b hairline text-sm flex items-center justify-between">
              <span>История запросов</span>
              <span className="text-xs mono uppercase tracking-wider" style={{ color: 'var(--muted)' }}>14 ВСЕГО</span>
            </div>
            <div className="divide-y divide-stone-200">
              {LISTINGS.slice(0, 3).map((l, i) => (
                <div key={i} className="px-6 py-3 flex items-center gap-4">
                  <div className="w-10 shrink-0"><WatchTile listing={l} ratio={1} padding="p-1"/></div>
                  <div className="flex-1">
                    <div className="text-sm">{l.brand} {l.model}</div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>{(95 - i*7)}% совпадение · {i+1} {i === 0 ? 'час' : 'дня'} назад</div>
                  </div>
                  <span className="text-xs" style={{ color: 'var(--muted)' }}>{fmt(l.price)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfileScreen = ({ go, listings }) => {
  const [tab, setTab] = React.useState('listings');
  const myListings = listings.slice(0, 5);
  return (
    <div className="max-w-[1280px] mx-auto px-8 py-10">
      {/* Header */}
      <div className="grid grid-cols-12 gap-8 items-end pb-8 border-b hairline">
        <div className="col-span-8 flex items-center gap-6">
          <div className="w-24 h-24 grid place-items-center serif text-3xl" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
            МК
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="serif text-4xl leading-none">moskva_chrono</h1>
              <span className="mono text-[11px] tracking-wider px-2 py-1 flex items-center gap-1.5"
                style={{ color: '#8C6A1A', background: 'rgba(196,154,58,0.10)', border: '1px solid rgba(196,154,58,0.45)' }}>
                <IconCrown size={12}/> PREMIUM
              </span>
            </div>
            <div className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
              Михаил К. · Москва · На сайте с 2024 · Прошёл 4-eyes одобрение продавца
            </div>
            <div className="flex items-center gap-5 mt-4 text-xs">
              <span className="flex items-center gap-1.5"><IconStar size={13} className="text-amber-500"/> 4.9 — 23 отзыва</span>
              <span className="flex items-center gap-1.5"><IconCheckDouble size={13} className="text-emerald-600"/> 18 завершённых сделок</span>
              <span style={{ color: 'var(--muted)' }}>Среднее время ответа · 12 мин</span>
            </div>
          </div>
        </div>
        <div className="col-span-4 flex justify-end gap-2">
          <button className="px-4 py-2.5 btn-ghost text-sm">Поделиться профилем</button>
          <button className="px-4 py-2.5 btn-primary text-sm flex items-center gap-2"><IconSettings size={14}/> Редактировать</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-8 border-b hairline">
        {[
          ['listings', 'Мои объявления', 5],
          ['deals', 'Мои сделки', 18],
          ['favs', 'Избранное', 12],
          ['settings', 'Настройки', null],
        ].map(([k, l, c]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`py-4 text-sm flex items-center gap-2 ${tab===k ? 'tab-active' : 'opacity-60'}`}>
            {l}
            {c !== null && <span className="mono text-[10px]" style={{ color: 'var(--muted)' }}>{c}</span>}
          </button>
        ))}
      </div>

      <div className="py-8">
        {tab === 'listings' && (
          <>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Pill>Все 5</Pill>
                <Pill tone="muted">Активные 4</Pill>
                <Pill tone="muted">На модерации 1</Pill>
                <Pill tone="muted">Архив 0</Pill>
              </div>
              <button className="px-4 py-2.5 btn-primary text-sm flex items-center gap-2"><IconPlus size={14}/> Подать новое</button>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {myListings.map(l => (
                <div key={l.id} className="relative">
                  <ListingCard listing={l} onClick={() => go('listing', l.id)} />
                  <div className="absolute top-3 left-3 mono text-[10px] tracking-wider px-2 py-1"
                    style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                    АКТИВНО
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
        {tab === 'deals' && (
          <div className="border hairline">
            {[
              ['ЗАВЕРШЕНА', 'Tudor Black Bay 58', '320 000 ₽', '03 МАЯ 2026', 'emerald'],
              ['В ПРОЦЕССЕ', 'Omega Seamaster', '580 000 ₽', '06 МАЯ 2026', 'gold'],
              ['ЗАВЕРШЕНА', 'IWC Portuguese', '890 000 ₽', '21 АПР 2026', 'emerald'],
              ['ОТМЕНЕНА', 'Cartier Santos', '950 000 ₽', '14 АПР 2026', 'muted'],
            ].map((row, i) => (
              <div key={i} className="grid grid-cols-12 gap-6 px-6 py-5 border-b hairline last:border-b-0 items-center">
                <div className="col-span-2">
                  <span className="mono text-[10px] tracking-wider"
                    style={{ color: row[4]==='emerald'?'#047857':row[4]==='gold'?'#8C6A1A':'var(--muted)' }}>
                    {row[0]}
                  </span>
                </div>
                <div className="col-span-5 serif text-lg">{row[1]}</div>
                <div className="col-span-2 mono text-sm" style={{ color: 'var(--muted)' }}>{row[3]}</div>
                <div className="col-span-2 serif text-lg text-right">{row[2]}</div>
                <button className="col-span-1 text-xs flex justify-end" style={{ color: 'var(--muted)' }}>Подробнее →</button>
              </div>
            ))}
          </div>
        )}
        {tab === 'favs' && (
          <div className="grid grid-cols-3 gap-6">
            {listings.slice(2, 5).map(l => <ListingCard key={l.id} listing={l} onClick={() => go('listing', l.id)} />)}
          </div>
        )}
        {tab === 'settings' && (
          <div className="grid grid-cols-12 gap-8">
            {/* Subscription */}
            <div className="col-span-7">
              <div className="border hairline">
                <div className="px-6 py-4 border-b hairline flex items-center justify-between">
                  <div>
                    <div className="text-xs mono uppercase tracking-wider" style={{ color: 'var(--muted)' }}>ТЕКУЩИЙ ТАРИФ</div>
                    <div className="serif text-2xl mt-1">FREE</div>
                  </div>
                  <Pill>2 / 5 идентификаций</Pill>
                </div>
                <div className="p-6">
                  <div className="text-xs mono uppercase tracking-wider mb-4" style={{ color: 'var(--muted)' }}>ВКЛЮЧЕНО В ВАШ ТАРИФ</div>
                  <ul className="space-y-2.5 text-sm mb-6">
                    {['До 5 запросов идентификации в месяц','3 активных объявления','Стандартная очередь модерации','Базовая статистика по лотам'].map(x => (
                      <li key={x} className="flex items-center gap-2.5"><IconCheck size={14} className="gold"/> {x}</li>
                    ))}
                  </ul>
                  <div className="border-t hairline pt-6 grid grid-cols-2 gap-6">
                    <div>
                      <div className="serif text-xl flex items-center gap-2">PREMIUM <IconCrown size={16} className="gold"/></div>
                      <div className="text-sm mb-3" style={{ color: 'var(--muted)' }}>Безлимит идентификаций · Ускоренная модерация · 25 активных объявлений</div>
                      <button disabled className="w-full py-3 text-sm tracking-wide cursor-not-allowed"
                        style={{ background: 'var(--border)', color: 'var(--muted)' }}>
                        Скоро будет
                      </button>
                    </div>
                    <div className="text-sm" style={{ color: 'var(--muted)' }}>
                      Подписка появится в третьем квартале 2026. Подписавшиеся на лист ожидания получат месяц бесплатно.
                      <button className="mt-3 text-xs underline block" style={{ color: 'var(--text)' }}>Записаться в лист ожидания</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Misc settings */}
            <div className="col-span-5 space-y-3">
              <SettingsRow title="Личные данные" sub="Имя, телефон, способ связи"/>
              <SettingsRow title="Уведомления" sub="Email, web-push, события сделок"/>
              <SettingsRow title="Безопасность" sub="Пароль, 2FA, активные сессии"/>
              <SettingsRow title="Платежи и реквизиты" sub="Для приёма оплаты вне платформы"/>
              <SettingsRow title="Удалить аккаунт" sub="Аккаунт можно восстановить в течение 30 дней" danger/>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const SettingsRow = ({ title, sub, danger }) => (
  <button className="w-full flex items-center gap-4 p-5 border hairline hover:bg-black/[0.02] text-left">
    <div className="flex-1">
      <div className={`text-sm font-medium ${danger?'text-red-700':''}`}>{title}</div>
      <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{sub}</div>
    </div>
    <IconChevronRight size={14} style={{ color: 'var(--muted)' }}/>
  </button>
);

// ============================================================
// MAIN APP
// ============================================================
const App = () => {
  const [screen, setScreen] = React.useState('home');
  const [listingId, setListingId] = React.useState(LISTINGS[0].id);
  const [dark, setDark] = React.useState(false);
  React.useEffect(() => {
    document.body.classList.toggle('dark-mode', dark);
  }, [dark]);
  const go = (s, id) => { setScreen(s); if (id) setListingId(id); window.scrollTo(0, 0); };
  const listing = LISTINGS.find(l => l.id === listingId) || LISTINGS[0];
  return (
    <div data-screen-label={screenLabel(screen)}>
      <Header active={screen} setScreen={(s) => go(s)} dark={dark} setDark={setDark}/>
      {screen === 'home' && <HomeScreen go={go} listings={LISTINGS}/>}
      {screen === 'catalog' && <CatalogScreen go={go} listings={LISTINGS}/>}
      {screen === 'listing' && <ListingDetailScreen listing={listing} go={go}/>}
      {screen === 'chat' && <ChatScreen go={go}/>}
      {screen === 'identify' && <IdentifyScreen/>}
      {screen === 'profile' && <ProfileScreen go={go} listings={LISTINGS}/>}
      <Footer/>
    </div>
  );
};

const screenLabel = (s) => ({
  home: '01 Главная',
  catalog: '02 Каталог',
  listing: '03 Карточка лота',
  chat: '04 Чат',
  identify: '05 Идентификация',
  profile: '06 Профиль',
}[s]);

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
