// Remaining admin screens + main App

// === SELLER APPLICANTS ===
const ApplicantsScreen = () => {
  const [filter, setFilter] = React.useState('all');
  const [openId, setOpenId] = React.useState('sa-103');
  const open = SELLER_APPLICANTS.find(a => a.id === openId);
  return (
    <>
      <TopBar title="Заявки на право публикации" sub="4-EYES · 4 АКТИВНЫХ"/>
      <div className="px-10 py-8">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7">
            <div className="flex items-center gap-2 mb-4">
              {[['all','Все 5'], ['pending','Ждут A · 2'], ['awaiting-b','Ждут Б · 2'], ['approved','Одобрено · 1']].map(([k,l]) => (
                <button key={k} onClick={() => setFilter(k)} className={`px-3 py-1.5 text-xs ${filter===k?'btn-primary':'btn-ghost'}`}>{l}</button>
              ))}
              <div className="flex-1"/>
              <span className="mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--muted)' }}>СОРТ ПО ДАТЕ</span>
            </div>
            <Card noPad>
              <table>
                <thead><tr>
                  <th>Кандидат</th><th>Город</th><th>Подал</th><th>Портфолио</th><th>4-EYES</th><th></th>
                </tr></thead>
                <tbody>
                  {SELLER_APPLICANTS.map(a => {
                    const isActive = a.id === openId;
                    return (
                      <tr key={a.id} onClick={() => setOpenId(a.id)} className="cursor-pointer" style={{ background: isActive?'rgba(15,23,42,0.04)':'transparent' }}>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full grid place-items-center mono text-[10px]" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                              {a.handle.slice(0,2).toUpperCase()}
                            </div>
                            <div>
                              <div className="text-sm font-medium">{a.handle}</div>
                              <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{a.realName}</div>
                            </div>
                          </div>
                        </td>
                        <td>{a.city}</td>
                        <td className="mono text-xs" style={{ color: 'var(--muted)' }}>{a.submittedAt}</td>
                        <td>{a.portfolio} лот{a.portfolio===1?'':'а'}</td>
                        <td><FourEyes a={a.decisionA} b={a.decisionB} compact/></td>
                        <td>
                          {a.status==='approved' && <StatusPill tone="emerald" dot>ОДОБРЕН</StatusPill>}
                          {a.status==='awaiting-b' && <StatusPill tone="gold" dot>ЖДЁТ Б</StatusPill>}
                          {a.status==='pending' && <StatusPill tone="slate">НОВЫЙ</StatusPill>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </Card>
          </div>

          {/* Detail */}
          <aside className="col-span-5 sticky top-24 self-start">
            <Card>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full grid place-items-center mono text-xs" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                    {open.handle.slice(0,2).toUpperCase()}
                  </div>
                  <div>
                    <div className="serif text-xl leading-tight">{open.handle}</div>
                    <div className="text-xs" style={{ color: 'var(--muted)' }}>{open.realName} · {open.city}</div>
                  </div>
                </div>
                <span className="mono text-[10px] tracking-wider" style={{ color: 'var(--muted)' }}>{open.id.toUpperCase()}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 my-4 text-center">
                <div className="p-3 border hairline">
                  <div className="serif text-xl">{open.portfolio}</div>
                  <div className="mono text-[9px] tracking-wider mt-1" style={{ color: 'var(--muted)' }}>ЛОТЫ</div>
                </div>
                <div className="p-3 border hairline">
                  <div className="serif text-xl">{open.kyc==='ok'?'OK':'⚠'}</div>
                  <div className="mono text-[9px] tracking-wider mt-1" style={{ color: 'var(--muted)' }}>KYC</div>
                </div>
                <div className="p-3 border hairline">
                  <div className="serif text-xl">{open.flags.length}</div>
                  <div className="mono text-[9px] tracking-wider mt-1" style={{ color: 'var(--muted)' }}>ФЛАГОВ</div>
                </div>
              </div>

              {open.flags.length > 0 && (
                <div className="p-3 border hairline mb-4" style={{ background: 'rgba(196,154,58,0.06)', borderColor: 'rgba(196,154,58,0.40)' }}>
                  <div className="mono text-[10px] tracking-wider mb-1.5 gold">ВНИМАНИЕ</div>
                  {open.flags.map((f,i) => <div key={i} className="text-xs">{f}</div>)}
                </div>
              )}

              <div className="mono text-[10px] tracking-wider mb-2" style={{ color: 'var(--muted)' }}>ПОРТФОЛИО (ЧЕРНОВИКИ ЛОТОВ)</div>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {LISTINGS.slice(0, 3).map(l => (
                  <div key={l.id} className="border hairline">
                    <WatchTile listing={l} ratio={1} padding="p-2"/>
                    <div className="px-2 py-1.5">
                      <div className="text-[10px] mono uppercase truncate" style={{ color: 'var(--muted)' }}>{l.brand}</div>
                      <div className="text-[11px] truncate">{l.model}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mono text-[10px] tracking-wider mb-2" style={{ color: 'var(--muted)' }}>4-EYES РЕШЕНИЕ</div>
              <div className="grid grid-cols-2 gap-2 mb-4">
                <DecisionSlot label="A" decision={open.decisionA}/>
                <DecisionSlot label="Б" decision={open.decisionB} canAct={!!open.decisionA}/>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button className="py-2.5 btn-emerald text-sm flex items-center justify-center gap-2">
                  <IconCheck size={14}/> Одобрить
                </button>
                <button className="py-2.5 btn-danger text-sm flex items-center justify-center gap-2">
                  <IconX size={14}/> Отклонить
                </button>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </>
  );
};

// === COMPLAINTS ===
const ComplaintsScreen = () => (
  <>
    <TopBar title="Жалобы и скрытые сообщения" sub="ЖУРНАЛ · 6 ЗАПИСЕЙ"
      actions={<button className="px-3 py-2 btn-ghost text-sm flex items-center gap-2"><IconSliders size={13}/> Фильтры</button>}/>
    <div className="px-10 py-8">
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {[
          ['Все', 6, 'default'],
          ['Авто-маскировка', 3, 'gold'],
          ['Жалобы пользователей', 1, 'rose'],
          ['Подделка / фейк', 1, 'rose'],
          ['Спам/ссылки', 1, 'slate'],
        ].map(([l, c, tone], i) => (
          <button key={i} className="px-3 py-2 border hairline text-sm flex items-center gap-2 whitespace-nowrap"
            style={{ background: i===0?'var(--text)':'transparent', color: i===0?'var(--bg)':'var(--text)' }}>
            {l} <span className="mono text-[10px] opacity-70">{c}</span>
          </button>
        ))}
      </div>
      <Card noPad>
        <table>
          <thead><tr>
            <th style={{width:90}}>ID</th><th>Тип</th><th>Лот / Пользователь</th><th>Что замечено</th><th>Серьёзность</th><th>Статус</th><th>Время</th><th></th>
          </tr></thead>
          <tbody>
            {COMPLAINTS.map(c => {
              const l = LISTINGS.find(x => x.id === c.listingId);
              const kindMap = {
                'masked-contact': { label: 'Маскировка', tone: 'gold', Icon: IconLock },
                'spam-link': { label: 'Спам / ссылка', tone: 'slate', Icon: IconShare },
                'user-report': { label: 'Жалоба', tone: 'rose', Icon: IconShield },
                'fake-listing': { label: 'Фейк-лот', tone: 'rose', Icon: IconX },
              };
              const k = kindMap[c.kind];
              return (
                <tr key={c.id}>
                  <td className="mono text-xs">{c.id.toUpperCase()}</td>
                  <td><span className="inline-flex items-center gap-1.5"><k.Icon size={12}/> {k.label}</span></td>
                  <td>
                    <div className="text-sm">{l.brand} {l.model.split(' ')[0]}</div>
                    <div className="text-[11px]" style={{ color: 'var(--muted)' }}>@{c.user}</div>
                  </td>
                  <td className="text-xs max-w-xs"><span className="mono px-1.5 py-0.5" style={{ background: 'var(--border)' }}>{c.target || '—'}</span> <span className="block mt-1" style={{ color: 'var(--muted)' }}>{c.notes}</span></td>
                  <td><StatusPill tone={c.severity==='high'?'rose':c.severity==='medium'?'gold':'muted'} dot>{c.severity.toUpperCase()}</StatusPill></td>
                  <td>
                    {c.status==='auto-masked' && <StatusPill tone="emerald">АВТО · СКРЫТО</StatusPill>}
                    {c.status==='open' && <StatusPill tone="rose" dot>ОТКРЫТА</StatusPill>}
                    {c.status==='investigating' && <StatusPill tone="gold" dot>В РАБОТЕ</StatusPill>}
                  </td>
                  <td className="mono text-xs" style={{ color: 'var(--muted)' }}>{c.at}</td>
                  <td className="text-right"><button className="text-xs underline">Открыть →</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
      <p className="mt-4 text-[11px] mono tracking-wider" style={{ color: 'var(--muted)' }}>
        АВТОМАСКИРОВКА · НОМЕРА, EMAIL И ССЫЛКИ ЗАМЕНЯЮТСЯ В ЧАТЕ АВТОМАТИЧЕСКИ. ЗАПИСИ ХРАНЯТСЯ 90 ДНЕЙ.
      </p>
    </div>
  </>
);

// === DISPUTES ===
const DisputesScreen = () => {
  const [openId, setOpenId] = React.useState('d-318');
  const d = DISPUTES.find(x => x.id === openId);
  const l = LISTINGS.find(x => x.id === d.listingId);
  return (
    <>
      <TopBar title="Спорные диалоги" sub={`${DISPUTES.filter(x => x.state!=='resolved').length} АКТИВНЫХ`}/>
      <div className="grid grid-cols-12" style={{ minHeight: 'calc(100vh - 109px)' }}>
        <aside className="col-span-4 border-r hairline">
          {DISPUTES.map(disp => {
            const ll = LISTINGS.find(x => x.id === disp.listingId);
            const isActive = disp.id === openId;
            return (
              <button key={disp.id} onClick={() => setOpenId(disp.id)}
                className="w-full text-left p-4 border-b hairline hover:bg-black/[0.02]"
                style={{ background: isActive?'rgba(15,23,42,0.04)':'var(--card)', borderLeft: isActive?'2px solid var(--rose)':'2px solid transparent' }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="mono text-[10px] tracking-wider">{disp.id.toUpperCase()}</span>
                  {disp.state==='admin-active' && <StatusPill tone="rose" dot>АДМИН РАЗБИРАЕТ</StatusPill>}
                  {disp.state==='admin-joined' && <StatusPill tone="gold" dot>ПОДКЛЮЧЁН</StatusPill>}
                  {disp.state==='awaiting-admin' && <StatusPill tone="rose">НУЖЕН АДМИН</StatusPill>}
                  {disp.state==='resolved' && <StatusPill tone="emerald">РЕШЁН</StatusPill>}
                </div>
                <div className="flex gap-2 items-center text-sm">
                  <div className="w-9 shrink-0"><WatchTile listing={ll} ratio={1} padding="p-1"/></div>
                  <div className="flex-1 min-w-0">
                    <div className="truncate">{ll.brand} {ll.model.split(' ')[0]}</div>
                    <div className="text-[11px] truncate" style={{ color: 'var(--muted)' }}>{disp.participants.join(' ↔ ')}</div>
                  </div>
                </div>
                <div className="mt-2 text-xs line-clamp-2" style={{ color: 'var(--muted)' }}>{disp.summary}</div>
                <div className="mt-2 flex items-center justify-between text-[11px] mono" style={{ color: 'var(--muted)' }}>
                  <span>ОТКРЫТ {disp.opened}</span>
                  <span>{disp.lastActivity}</span>
                </div>
              </button>
            );
          })}
        </aside>

        <section className="col-span-8 p-10">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="mono text-[10px] tracking-wider mb-1.5" style={{ color: 'var(--muted)' }}>{d.id.toUpperCase()} · ОТКРЫТ {d.opened}</div>
              <h2 className="serif text-3xl leading-tight">Спор по лоту: {l.brand} {l.model}</h2>
              <div className="text-sm mt-2" style={{ color: 'var(--muted)' }}>
                Участники: <span className="mono" style={{ color: 'var(--text)' }}>@{d.participants[0]}</span> ↔ <span className="mono" style={{ color: 'var(--text)' }}>@{d.participants[1]}</span>
              </div>
            </div>
            <div className="flex gap-2">
              {d.state !== 'resolved' && (
                <>
                  <button className="px-4 py-2.5 btn-primary text-sm flex items-center gap-2 whitespace-nowrap"><IconMessage size={14}/> Подключиться</button>
                  <button className="px-4 py-2.5 btn-ghost text-sm whitespace-nowrap">Эскалировать</button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-7">
              <Card>
                <div className="serif text-lg mb-3">Суть спора</div>
                <p className="text-sm leading-relaxed">{d.summary}</p>
              </Card>
              <Card className="mt-4">
                <div className="serif text-lg mb-4">Лента событий</div>
                <div className="space-y-4">
                  {[
                    ['09:05', '@'+d.participants[0], 'Часы пришли с другим серийником, есть фотофиксация. Просим разбирательство.'],
                    ['09:14', '@'+d.participants[1], 'Серийник тот же, на фото плохой ракурс. Готов прислать видео при свете.'],
                    ['09:42', '@ksa (админ)', 'Подключаюсь. Запрашиваю у обоих сторон серийник под одинаковым углом и видео крупного плана.'],
                    ['12 мин назад', '@'+d.participants[1], 'Прислал видео и снимок при свете лампы.'],
                  ].map(([t, who, txt], i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-8 h-8 shrink-0 rounded-full grid place-items-center mono text-[10px]"
                        style={{ background: who.includes('админ')?'var(--gold)':'var(--text)', color: who.includes('админ')?'#1A1714':'var(--bg)' }}>
                        {who.replace('@','').slice(0,2).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-xs mb-1">
                          <span className="mono">{who}</span>
                          <span style={{ color: 'var(--muted)' }}>· {t}</span>
                        </div>
                        <div className="text-sm">{txt}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            <div className="col-span-5 space-y-4">
              <Card>
                <div className="serif text-lg mb-3">Лот в споре</div>
                <div className="border hairline mb-3"><WatchTile listing={l} ratio={1} padding="p-6"/></div>
                <div className="text-xs mono uppercase" style={{ color: 'var(--muted)' }}>{l.brand}</div>
                <div className="serif text-lg">{l.model}</div>
                <div className="flex justify-between text-sm mt-2">
                  <span>{fmt(l.price)}</span>
                  <span style={{ color: 'var(--muted)' }}>REF. {l.ref}</span>
                </div>
              </Card>
              <Card>
                <div className="serif text-lg mb-3">Действия модератора</div>
                <div className="space-y-2">
                  <button className="w-full py-2.5 btn-emerald text-sm flex items-center justify-center gap-2"><IconCheck size={13}/> Закрыть как разрешённый</button>
                  <button className="w-full py-2.5 btn-ghost text-sm flex items-center justify-center gap-2"><IconClock size={13}/> Заморозить лот на 24ч</button>
                  <button className="w-full py-2.5 btn-danger text-sm flex items-center justify-center gap-2"><IconX size={13}/> Снять лот, заблокировать</button>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// === USERS ===
const UsersScreen = () => (
  <>
    <TopBar title="База пользователей и продавцов" sub={`${ALL_USERS.length} АККАУНТОВ`}
      actions={
        <button className="px-3 py-2 btn-ghost text-sm flex items-center gap-2"><IconUpload size={13}/> Экспорт CSV</button>
      }/>
    <div className="px-10 py-8">
      <div className="flex gap-2 mb-4 overflow-x-auto">
        {[['Все', ALL_USERS.length], ['Продавцы', 6], ['Покупатели', 3], ['Premium', 3], ['С флагами', 4], ['На проверке', 2]].map(([l, c], i) => (
          <button key={i} className="px-3 py-2 border hairline text-sm flex items-center gap-2 whitespace-nowrap"
            style={{ background: i===0?'var(--text)':'transparent', color: i===0?'var(--bg)':'var(--text)' }}>
            {l} <span className="mono text-[10px] opacity-70">{c}</span>
          </button>
        ))}
        <div className="flex-1"/>
        <div className="relative">
          <IconSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }}/>
          <input className="pl-9 pr-3 py-2 text-sm border hairline bg-transparent w-56" placeholder="Поиск по никнейму…"/>
        </div>
      </div>
      <Card noPad>
        <table>
          <thead><tr>
            <th style={{width:60}}><input type="checkbox"/></th>
            <th>Аккаунт</th><th>Роль</th><th>Тариф</th><th>Город</th><th>Регистрация</th>
            <th className="text-right">Лоты</th><th className="text-right">Сделки</th>
            <th className="text-right">Рейтинг</th><th>Статус</th><th></th>
          </tr></thead>
          <tbody>
            {ALL_USERS.map(u => (
              <tr key={u.handle}>
                <td><input type="checkbox"/></td>
                <td>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full grid place-items-center mono text-[10px]" style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                      {u.handle.slice(0,2).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-medium flex items-center gap-1.5">
                        {u.handle}
                        {u.flags > 0 && <span className="mono text-[9px] px-1" style={{ color: 'var(--rose)', background: 'rgba(185,28,28,0.07)' }}>{u.flags} ⚑</span>}
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--muted)' }}>{u.realName}</div>
                    </div>
                  </div>
                </td>
                <td className="text-sm">{u.role}</td>
                <td>{u.kind==='premium' ? <StatusPill tone="gold" dot>PREMIUM</StatusPill> : <StatusPill tone="muted">FREE</StatusPill>}</td>
                <td className="text-sm">{u.city}</td>
                <td className="mono text-xs" style={{ color: 'var(--muted)' }}>{u.joined}</td>
                <td className="text-right serif text-base">{u.listings}</td>
                <td className="text-right serif text-base">{u.deals}</td>
                <td className="text-right">
                  <span className="inline-flex items-center gap-1">
                    <IconStar size={11} className="text-amber-500"/> {u.rating.toFixed(1)}
                  </span>
                </td>
                <td>
                  {u.status==='active' && <StatusPill tone="emerald" dot>АКТИВЕН</StatusPill>}
                  {u.status==='review' && <StatusPill tone="gold" dot>ПРОВЕРКА</StatusPill>}
                </td>
                <td className="text-right">
                  <button className="text-xs underline">Профиль →</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  </>
);

// === VERIFICATIONS LOG (light) ===
const VerificationsScreen = () => (
  <>
    <TopBar title="Журнал верификаций" sub="ВСЕ ВЕРИФИКАЦИИ ПЛАТФОРМЫ"/>
    <div className="px-10 py-8">
      <Card noPad>
        <table>
          <thead><tr>
            <th>Лот</th><th>Этапы</th><th>AI-скор</th><th>Решение A</th><th>Решение Б</th><th>Время</th>
          </tr></thead>
          <tbody>
            {MOD_QUEUE.map(q => {
              const l = LISTINGS.find(x => x.id === q.listingId);
              return (
                <tr key={q.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 shrink-0"><WatchTile listing={l} ratio={1} padding="p-1"/></div>
                      <div>
                        <div className="text-sm">{l.brand} {l.model}</div>
                        <div className="mono text-[10px]" style={{ color: 'var(--muted)' }}>{q.id.toUpperCase()}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      {['Модуль','AI','A','Б'].map((s, i) => {
                        const done = (s==='Модуль' || s==='AI') || (s==='A' && q.decisionA) || (s==='Б' && q.decisionB);
                        return (
                          <span key={i} className="mono text-[10px] tracking-wider px-2 py-1"
                            style={{ background: done?'rgba(4,120,87,0.08)':'var(--border)', color: done?'var(--emerald)':'var(--muted)' }}>
                            {s}{done?' ✓':''}
                          </span>
                        );
                      })}
                    </div>
                  </td>
                  <td><span className="serif text-base">{q.aiFlags.score}</span><span className="mono text-[10px] opacity-50">/100</span></td>
                  <td>{q.decisionA ? <span className="text-xs"><span className="mono">{q.decisionA.admin}</span> · {q.decisionA.at.split(' ')[1]}</span> : <span className="text-xs" style={{ color: 'var(--muted)' }}>—</span>}</td>
                  <td>{q.decisionB ? <span className="text-xs"><span className="mono">{q.decisionB.admin}</span> · {q.decisionB.at.split(' ')[1]}</span> : <span className="text-xs" style={{ color: 'var(--muted)' }}>—</span>}</td>
                  <td className="mono text-xs" style={{ color: 'var(--muted)' }}>{q.submittedAt}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  </>
);

// === MAIN APP ===
const screenLabels = {
  dashboard: '01 Дашборд',
  queue: '02 Очередь модерации',
  applicants: '03 Заявки продавцов',
  disputes: '04 Спорные диалоги',
  complaints: '05 Жалобы',
  users: '06 База пользователей',
  verifications: '07 Журнал верификаций',
};

const AdminApp = () => {
  const [screen, setScreen] = React.useState('dashboard');
  const [extra, setExtra] = React.useState(null);
  const go = (s, ex) => { setScreen(s); setExtra(ex || null); };
  return (
    <div className="flex" data-screen-label={screenLabels[screen]}>
      <Sidebar active={screen} setScreen={go}/>
      <main className="flex-1 min-w-0">
        {screen === 'dashboard' && <DashboardScreen go={go}/>}
        {screen === 'queue' && <QueueScreen initialId={extra}/>}
        {screen === 'applicants' && <ApplicantsScreen/>}
        {screen === 'complaints' && <ComplaintsScreen/>}
        {screen === 'disputes' && <DisputesScreen/>}
        {screen === 'users' && <UsersScreen/>}
        {screen === 'verifications' && <VerificationsScreen/>}
      </main>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<AdminApp/>);
