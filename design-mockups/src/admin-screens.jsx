// Admin screens
const Card = ({ children, className = '', noPad = false }) => (
  <div className={`border hairline ${className}`} style={{ background: 'var(--card)' }}>
    <div className={noPad ? '' : 'p-6'}>{children}</div>
  </div>
);

// === DASHBOARD ===
const DashboardScreen = ({ go }) => (
  <>
    <TopBar title="Доброе утро, Анна." sub="ДАШБОРД · 8 МАЯ 2026"
      actions={<button className="px-4 py-2 btn-primary text-sm">Скачать сводку</button>}/>
    <div className="px-10 py-8">
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-px mb-8" style={{ background: 'var(--border)' }}>
        {[
          { n: KPI.pendingMod, l: 'ЛОТЫ В МОДЕРАЦИИ', sub: '4 ждут второго одобрения', tone: 'gold', go: 'queue' },
          { n: KPI.pendingApplicants, l: 'ЗАЯВКИ ПРОДАВЦОВ', sub: '2 ждут второго одобрения', tone: 'gold', go: 'applicants' },
          { n: KPI.openDisputes, l: 'ОТКРЫТЫХ СПОРОВ', sub: '1 ждёт подключения', tone: 'rose', go: 'disputes' },
          { n: KPI.openComplaints, l: 'НОВЫХ ЖАЛОБ', sub: '0 high · 2 medium', tone: 'slate', go: 'complaints' },
        ].map((k, i) => (
          <button key={i} onClick={() => go(k.go)} className="p-6 text-left hover:bg-black/[0.02]" style={{ background: 'var(--card)' }}>
            <div className="flex items-start justify-between mb-3">
              <div className="serif text-5xl leading-none">{k.n}</div>
              <StatusPill tone={k.tone} dot>В РАБОТЕ</StatusPill>
            </div>
            <div className="mono text-[10px] tracking-wider uppercase" style={{ color: 'var(--muted)' }}>{k.l}</div>
            <div className="text-xs mt-1.5" style={{ color: 'var(--muted)' }}>{k.sub}</div>
          </button>
        ))}
      </div>

      {/* Two columns */}
      <div className="grid grid-cols-12 gap-6">
        {/* Recent queue */}
        <div className="col-span-7">
          <Card noPad>
            <div className="px-6 py-4 border-b hairline flex items-center justify-between">
              <div className="serif text-xl">Срочные задачи</div>
              <button onClick={() => go('queue')} className="text-xs flex items-center gap-1" style={{ color: 'var(--muted)' }}>
                Все 14 <IconArrowRight size={11}/>
              </button>
            </div>
            <div className="divide-y divide-stone-200">
              {MOD_QUEUE.slice(0, 4).map(q => {
                const l = LISTINGS.find(x => x.id === q.listingId);
                return (
                  <button key={q.id} onClick={() => go('queue', q.id)} className="w-full flex items-center gap-4 px-6 py-4 hover:bg-black/[0.02] text-left">
                    <div className="w-12 shrink-0"><WatchTile listing={l} ratio={1} padding="p-1"/></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="mono text-[10px] tracking-wider" style={{ color: 'var(--muted)' }}>{q.id.toUpperCase()}</span>
                        {q.priority === 'high' && <StatusPill tone="rose" dot>HIGH</StatusPill>}
                        {q.aiFlags.flags.length > 0 && <StatusPill tone="gold">{q.aiFlags.flags.length} FLAG</StatusPill>}
                      </div>
                      <div className="text-sm truncate">{l.brand} {l.model} · {fmt(l.price)}</div>
                      <div className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>Ожидает: решение {q.awaiting}</div>
                    </div>
                    <FourEyes a={q.decisionA} b={q.decisionB} compact/>
                    <IconChevronRight size={14} style={{ color: 'var(--muted)' }}/>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Activity & metrics */}
        <div className="col-span-5 space-y-6">
          <Card>
            <div className="serif text-xl mb-4">Сегодня на платформе</div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
              <Metric n={KPI.todayPublished} l="ОПУБЛИКОВАНО ЛОТОВ"/>
              <Metric n={KPI.todaySignups} l="НОВЫХ РЕГИСТРАЦИЙ"/>
              <Metric n="142" l="ДИАЛОГОВ ОТКРЫТО"/>
              <Metric n={KPI.weekVolume} l="ОБОРОТ НЕДЕЛИ"/>
            </div>
          </Card>
          <Card noPad>
            <div className="px-6 py-4 border-b hairline serif text-xl">Лента событий</div>
            <div className="divide-y divide-stone-200">
              {[
                ['11:42', '@vsv одобрил Rolex Submariner mq-0438', 'gold'],
                ['11:39', 'Админ подключён к диалогу d-317', 'rose'],
                ['11:30', 'Новая заявка продавца — kazan_chrono_new', 'slate'],
                ['11:14', 'AI-флаг: переснятое фото в mq-0439', 'gold'],
                ['10:48', '@dim одобрил Patek Calatrava mq-0440', 'gold'],
              ].map(([time, txt, tone], i) => (
                <div key={i} className="px-6 py-3 flex items-start gap-3 text-sm">
                  <span className="mono text-[11px] mt-0.5 shrink-0" style={{ color: 'var(--muted)' }}>{time}</span>
                  <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: tone==='gold'?'var(--gold)':tone==='rose'?'var(--rose)':'var(--muted)' }}/>
                  <span className="flex-1">{txt}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  </>
);

const Metric = ({ n, l }) => (
  <div>
    <div className="serif text-3xl leading-none">{n}</div>
    <div className="mono text-[10px] tracking-wider uppercase mt-1.5" style={{ color: 'var(--muted)' }}>{l}</div>
  </div>
);

// === MODERATION QUEUE — master/detail ===
const QueueScreen = ({ initialId }) => {
  const [selectedId, setSelectedId] = React.useState(initialId || MOD_QUEUE[0].id);
  const [filter, setFilter] = React.useState('all');
  const filtered = MOD_QUEUE.filter(q => filter==='all' || (filter==='await-a' && !q.decisionA) || (filter==='await-b' && q.decisionA && !q.decisionB) || (filter==='flagged' && q.aiFlags.flags.length>0));
  const item = MOD_QUEUE.find(q => q.id === selectedId) || filtered[0];
  const listing = LISTINGS.find(l => l.id === item.listingId);
  return (
    <>
      <TopBar title="Очередь модерации лотов" sub="4-EYES · 14 В ОЧЕРЕДИ"/>
      <div className="grid grid-cols-12" style={{ minHeight: 'calc(100vh - 109px)' }}>
        {/* List */}
        <aside className="col-span-4 border-r hairline">
          <div className="border-b hairline px-5 py-3 flex items-center gap-2 overflow-x-auto" style={{ background: 'var(--card)' }}>
            {[['all','Все 14'], ['await-a','Ждут A'], ['await-b','Ждут Б'], ['flagged','С флагами']].map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)}
                className={`px-3 py-1.5 text-xs whitespace-nowrap ${filter===k?'btn-primary':'btn-ghost'}`}>
                {l}
              </button>
            ))}
          </div>
          <div className="divide-y divide-stone-200">
            {filtered.map(q => {
              const l = LISTINGS.find(x => x.id === q.listingId);
              const isActive = q.id === item.id;
              return (
                <button key={q.id} onClick={() => setSelectedId(q.id)}
                  className="w-full flex gap-3 p-4 text-left hover:bg-black/[0.02]"
                  style={{ background: isActive?'rgba(15,23,42,0.04)':'var(--card)', borderLeft: isActive?'2px solid var(--gold)':'2px solid transparent' }}>
                  <div className="w-14 shrink-0"><WatchTile listing={l} ratio={1} padding="p-1.5"/></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="mono text-[10px] tracking-wider" style={{ color: 'var(--muted)' }}>{q.id.toUpperCase()}</span>
                      {q.priority==='high' && <StatusPill tone="rose">HIGH</StatusPill>}
                    </div>
                    <div className="text-sm font-medium truncate">{l.brand} {l.model}</div>
                    <div className="text-[11px] mt-0.5 whitespace-nowrap" style={{ color: 'var(--muted)' }}>{q.submittedAt} · {fmt(l.price)}</div>
                    <div className="mt-2"><FourEyes a={q.decisionA} b={q.decisionB} compact/></div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Detail */}
        <section className="col-span-8 p-10" style={{ background: 'var(--bg)' }}>
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-5">
              <Card noPad>
                <WatchTile listing={listing} ratio={1.05} padding="p-12" label={item.id.toUpperCase()}/>
              </Card>
              <div className="grid grid-cols-5 gap-2 mt-2">
                {[0,1,2,3,4].map(i => (
                  <div key={i} className="border hairline" style={{ background: 'var(--card)' }}>
                    <WatchTile listing={listing} ratio={1} padding="p-2"/>
                  </div>
                ))}
              </div>
              <div className="mt-2 mono text-[10px] tracking-wider" style={{ color: 'var(--muted)' }}>
                {item.photos} ФОТО · {item.videos} ВИДЕО · СВЕРКА СЕРИЙНИКА — ОК
              </div>
            </div>

            <div className="col-span-7">
              <div className="flex items-start justify-between mb-1">
                <div className="mono text-[10px] tracking-wider" style={{ color: 'var(--muted)' }}>{listing.brand.toUpperCase()} · REF. {listing.ref}</div>
                <span className="serif text-2xl">{fmt(listing.price)}</span>
              </div>
              <h2 className="serif text-3xl leading-tight">{listing.model} · {listing.year}</h2>
              <div className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
                Продавец <span className="mono" style={{ color: 'var(--text)' }}>@{listing.seller.name}</span> · {listing.city} · {listing.condition}
              </div>

              {/* AI report */}
              <div className="mt-6 p-5 border hairline" style={{ background: 'var(--card)' }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <IconSparkles size={14} className="gold"/>
                    <span className="text-sm font-medium">AI-отчёт по верификации</span>
                  </div>
                  <span className="serif text-2xl">{item.aiFlags.score}<span className="text-base opacity-50">/100</span></span>
                </div>
                <div className="h-1.5 mb-4" style={{ background: 'var(--border)' }}>
                  <div className="h-full" style={{ width: item.aiFlags.score+'%', background: item.aiFlags.score>85?'var(--emerald)':item.aiFlags.score>70?'var(--gold)':'var(--rose)' }}/>
                </div>
                {item.aiFlags.flags.length === 0 ? (
                  <div className="text-sm flex items-center gap-2" style={{ color: 'var(--emerald)' }}>
                    <IconCheck size={14}/> Артефактов и подозрительных паттернов не выявлено
                  </div>
                ) : (
                  <ul className="space-y-2 text-sm">
                    {item.aiFlags.flags.map((f, i) => (
                      <li key={i} className="flex items-start gap-2"><IconInfo size={13} className="mt-0.5 shrink-0" style={{ color: 'var(--rose)' }}/> {f}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* 4-eyes decisions */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <DecisionSlot label="A" decision={item.decisionA}/>
                <DecisionSlot label="Б" decision={item.decisionB} canAct={!!item.decisionA}/>
              </div>

              {/* Notes */}
              <div className="mt-5">
                <div className="mono text-[10px] tracking-wider mb-2" style={{ color: 'var(--muted)' }}>КОММЕНТАРИЙ К РЕШЕНИЮ</div>
                <textarea rows="2" className="w-full px-3 py-2 text-sm border hairline bg-transparent" placeholder="Что вы проверили, какие нашли подтверждения или расхождения..."/>
              </div>

              <div className="mt-5 flex gap-3">
                <button className="flex-1 py-3 btn-emerald text-sm tracking-wide flex items-center justify-center gap-2">
                  <IconCheck size={15}/> Одобрить (Б)
                </button>
                <button className="flex-1 py-3 btn-danger text-sm tracking-wide flex items-center justify-center gap-2">
                  <IconX size={15}/> Отклонить
                </button>
                <button className="px-4 py-3 btn-ghost text-sm">Запросить переснять</button>
              </div>
              <div className="mt-3 text-[11px] mono tracking-wider" style={{ color: 'var(--muted)' }}>
                ВНИМАНИЕ · ПУБЛИКАЦИЯ ВОЗМОЖНА ТОЛЬКО ПОСЛЕ ДВУХ НЕЗАВИСИМЫХ ОДОБРЕНИЙ ОТ РАЗНЫХ МОДЕРАТОРОВ.
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

const DecisionSlot = ({ label, decision, canAct = true }) => (
  <div className="p-4 border hairline" style={{ background: 'var(--card)' }}>
    <div className="flex items-center justify-between mb-2">
      <div className="text-sm font-medium">Решение {label}</div>
      {decision ? <StatusPill tone="emerald" dot>ОДОБРЕНО</StatusPill> : <StatusPill tone="muted">{canAct?'ОЖИДАЕТ':'ЗАБЛОКИРОВАНО'}</StatusPill>}
    </div>
    {decision ? (
      <>
        <div className="flex items-center gap-2 mt-3">
          <div className="w-7 h-7 rounded-full grid place-items-center mono text-[10px]" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
            {decision.admin.replace('@','').slice(0,2).toUpperCase()}
          </div>
          <div>
            <div className="text-sm">{decision.admin}</div>
            <div className="mono text-[10px]" style={{ color: 'var(--muted)' }}>{decision.at}</div>
          </div>
        </div>
        {decision.note && <div className="mt-3 text-xs italic" style={{ color: 'var(--muted)' }}>«{decision.note}»</div>}
      </>
    ) : (
      <div className="text-xs mt-3" style={{ color: 'var(--muted)' }}>
        {canAct
          ? 'Второе независимое одобрение для публикации лота. Модератор A уже принял решение.'
          : 'Решение Б невозможно, пока решение A не принято.'}
      </div>
    )}
  </div>
);

window.Card = Card;
window.DashboardScreen = DashboardScreen;
window.QueueScreen = QueueScreen;
