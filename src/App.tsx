
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  LayoutDashboard, Truck, Package, Map, Wallet,
  GraduationCap, Mail, Bell, Menu, ArrowUpRight,
  ChevronRight, Globe, CircleDollarSign, X,
  CheckCircle, MapPin, ArrowLeft, LogOut, Lock, User,
  Eye, EyeOff
} from 'lucide-react'
import { supabase } from './supabase'
import './style.css'

type Load = {
  id: string
  from: string
  to: string
  cargo: string
  weight: string
  price: number
  type: string
  distance: string
  deadline: string
  description: string
}

type SavedData = {
  accepted?: string[]
  declined?: string[]
  statuses?: Record<string, string>
}

const initialLoads: Load[] = [
  { id: 'NW-2041', from: 'Варшава 🇵🇱', to: 'Рівне 🇺🇦', cargo: 'Побутова техніка', weight: '18 т', price: 1450, type: 'Тент', distance: '520 км', deadline: '30 грудня', description: 'Палетований вантаж. Завантаження на складі клієнта.' },
  { id: 'NW-2042', from: 'Берлін 🇩🇪', to: 'Львів 🇺🇦', cargo: 'Електроніка', weight: '12 т', price: 2100, type: 'Тент', distance: '850 км', deadline: '31 грудня', description: 'Крихкий вантаж. Потрібне дбайливе перевезення.' },
  { id: 'NW-2043', from: 'Прага 🇨🇿', to: 'Київ 🇺🇦', cargo: 'Будівельні матеріали', weight: '20 т', price: 1900, type: 'Тент', distance: '1150 км', deadline: '2 січня', description: 'Палетований вантаж.' },
  { id: 'NW-2044', from: 'Гданськ 🇵🇱', to: 'Тернопіль 🇺🇦', cargo: 'Продукти', weight: '16 т', price: 1750, type: 'Рефрижератор', distance: '720 км', deadline: '1 січня', description: 'Необхідно підтримувати температурний режим.' },
  { id: 'NW-2045', from: 'Будапешт 🇭🇺', to: 'Одеса 🇺🇦', cargo: 'Одяг', weight: '10 т', price: 1600, type: 'Тент', distance: '1050 км', deadline: '3 січня', description: 'Текстильна продукція на палетах.' },
  { id: 'NW-2046', from: 'Відень 🇦🇹', to: 'Житомир 🇺🇦', cargo: 'Меблі', weight: '14 т', price: 1850, type: 'Мега', distance: '980 км', deadline: '2 січня', description: 'Меблі в упаковці. Потрібне акуратне завантаження.' },
  { id: 'US-3101', from: 'Chicago 🇺🇸', to: 'New York 🇺🇸', cargo: 'Consumer goods', weight: '18 t', price: 2800, type: 'Dry Van', distance: '790 mi', deadline: '30 December', description: 'General freight. Standard delivery.' },
  { id: 'US-3102', from: 'Dallas 🇺🇸', to: 'Houston 🇺🇸', cargo: 'Electronics', weight: '12 t', price: 1200, type: 'Dry Van', distance: '240 mi', deadline: '31 December', description: 'Electronics on pallets.' },
  { id: 'US-3103', from: 'Los Angeles 🇺🇸', to: 'Phoenix 🇺🇸', cargo: 'Food products', weight: '16 t', price: 1900, type: 'Reefer', distance: '370 mi', deadline: '1 January', description: 'Temperature-controlled freight.' },
  { id: 'US-3104', from: 'Miami 🇺🇸', to: 'Atlanta 🇺🇸', cargo: 'Furniture', weight: '14 t', price: 2200, type: 'Dry Van', distance: '660 mi', deadline: '2 January', description: 'Furniture packed on pallets.' },
  { id: 'US-3105', from: 'Seattle 🇺🇸', to: 'Portland 🇺🇸', cargo: 'Paper products', weight: '20 t', price: 1100, type: 'Dry Van', distance: '175 mi', deadline: '2 January', description: 'Paper products.' },
  { id: 'US-3106', from: 'Boston 🇺🇸', to: 'Washington 🇺🇸', cargo: 'Medical supplies', weight: '8 t', price: 2400, type: 'Dry Van', distance: '440 mi', deadline: '3 January', description: 'Careful handling required.' },
]

const navItems = [
  { id: 'dashboard', label: 'Головна', icon: LayoutDashboard },
  { id: 'loads', label: 'Біржа вантажів', icon: Package },
  { id: 'carriers', label: 'Перевізники', icon: Truck },
  { id: 'active', label: 'Активні перевезення', icon: CheckCircle },
  { id: 'routes', label: 'GPS та маршрути', icon: Map },
  { id: 'finance', label: 'Фінанси', icon: Wallet },
  { id: 'training', label: 'Навчання', icon: GraduationCap },
  { id: 'mail', label: 'Повідомлення', icon: Mail },
]

const statusesList = [
  'Очікує завантаження',
  'Завантажено',
  'У дорозі',
  'Доставлено',
]

export default function App() {
  const [user, setUser] = useState<any>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [dataReady, setDataReady] = useState(false)

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  const [authError, setAuthError] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  const [active, setActive] = useState('dashboard')
  const [market, setMarket] = useState<'EU' | 'US'>('EU')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [selectedLoad, setSelectedLoad] = useState<Load | null>(null)

  const [accepted, setAccepted] = useState<string[]>([])
  const [declined, setDeclined] = useState<string[]>([])
  const [statuses, setStatuses] = useState<Record<string, string>>({})

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return

      if (error) setAuthError(error.message)

      setUser(data.session?.user ?? null)
      setAuthLoading(false)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return
        setUser(session?.user ?? null)
        setDataReady(false)
      }
    )

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!user) {
      setDataReady(false)
      return
    }

    let cancelled = false

    async function loadUserData() {
      setSaveMessage('Завантажуємо ваші дані...')

      const { data, error } = await supabase
        .from('user_data')
        .select('data')
        .eq('user_id', user.id)
        .maybeSingle()

      if (cancelled) return

      if (error) {
        setSaveMessage('Помилка завантаження: ' + error.message)
        return
      }

      const saved = (data?.data || {}) as SavedData

      setAccepted(saved.accepted || [])
      setDeclined(saved.declined || [])
      setStatuses(saved.statuses || {})
      setDataReady(true)
      setSaveMessage('Дані завантажено')
    }

    loadUserData()

    return () => {
      cancelled = true
    }
  }, [user])

  useEffect(() => {
    if (!user || !dataReady) return

    const timer = setTimeout(async () => {
      setSaveMessage('Збереження...')

      const { error } = await supabase
        .from('user_data')
        .upsert({
          user_id: user.id,
          data: { accepted, declined, statuses },
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' })

      if (error) {
        setSaveMessage('Помилка збереження: ' + error.message)
      } else {
        setSaveMessage('Усі зміни збережено')
      }
    }, 800)

    return () => clearTimeout(timer)
  }, [user, dataReady, accepted, declined, statuses])

  const handleAuth = async () => {
    setAuthError('')
    setAuthMessage('')

    if (!email.trim() || !password) {
      setAuthError('Введіть електронну пошту та пароль.')
      return
    }

    if (password.length < 6) {
      setAuthError('Пароль має містити щонайменше 6 символів.')
      return
    }

    setAuthBusy(true)

    try {
      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo:
              window.location.origin + window.location.pathname,
          },
        })

        if (error) throw error

        if (!data.session) {
          setAuthMessage(
            'Реєстрацію створено! Перевірте електронну пошту та підтвердьте адресу, після цього увійдіть.'
          )
        } else {
          setAuthMessage('Акаунт створено успішно!')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })

        if (error) throw error
      }
    } catch (error: any) {
      setAuthError(error.message || 'Не вдалося виконати операцію.')
    } finally {
      setAuthBusy(false)
    }
  }

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setSaveMessage('Помилка виходу: ' + error.message)
    } else {
      setAccepted([])
      setDeclined([])
      setStatuses({})
      setActive('dashboard')
      setSelectedLoad(null)
      setSaveMessage('')
    }
  }

  const allLoads = initialLoads

  const loads = allLoads.filter(load =>
    market === 'EU'
      ? load.id.startsWith('NW')
      : load.id.startsWith('US')
  )

  const activeLoads = allLoads.filter(load =>
    accepted.includes(load.id)
  )

  const acceptLoad = (load: Load) => {
    if (!accepted.includes(load.id)) {
      setAccepted(prev => [...prev, load.id])
    }

    setSelectedLoad(null)
    setActive('active')
  }

  const declineLoad = (load: Load) => {
    setDeclined(prev =>
      prev.includes(load.id) ? prev : [...prev, load.id]
    )
    setSelectedLoad(null)
  }

  const changeStatus = (id: string, status: string) => {
    setStatuses(prev => ({ ...prev, [id]: status }))
  }

  const openLoad = (load: Load) => {
    setSelectedLoad(load)
  }

  const activeStatus = (id: string) =>
    statuses[id] || 'Очікує завантаження'

  if (authLoading) {
    return (
      <div style={authPageStyle}>
        <div style={authCardStyle}>
          <div style={authLogoStyle}>N</div>
          <h1 style={authBrandStyle}>NORDWAY</h1>
          <div style={authSubtitleStyle}>LOGISTICS 2.0</div>
          <div style={authLoadingStyle}>Перевіряємо авторизацію...</div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div style={authPageStyle}>
        <div style={authCardStyle}>
          <div style={authLogoStyle}>N</div>

          <div style={authBrandStyle}>NORDWAY</div>
          <div style={authSubtitleStyle}>
            LOGISTICS 2.0 · НАВЧАЛЬНИЙ ЦЕНТР
          </div>

          <div style={authDividerStyle} />

          <h2 style={authHeadingStyle}>
            {authMode === 'login'
              ? 'Вхід в акаунт'
              : 'Створення акаунта'}
          </h2>

          <p style={authDescriptionStyle}>
            Ваш особистий простір диспетчера
          </p>

          <div style={authFormStyle}>
            <label style={authLabelStyle}>
              Електронна пошта
            </label>

            <div style={authInputWrapStyle}>
              <User size={19} style={authFieldIconStyle} />
              <input
                style={authInputStyle}
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <label style={authLabelStyle}>
              Пароль
            </label>

            <div style={authInputWrapStyle}>
              <Lock size={19} style={authFieldIconStyle} />

              <input
                style={authPasswordInputStyle}
                type={showPassword ? 'text' : 'password'}
                placeholder="Мінімум 6 символів"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete={
                  authMode === 'login'
                    ? 'current-password'
                    : 'new-password'
                }
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAuth()
                }}
              />

              <button
                type="button"
                style={authEyeButtonStyle}
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={
                  showPassword ? 'Приховати пароль' : 'Показати пароль'
                }
              >
                {showPassword
                  ? <EyeOff size={21} />
                  : <Eye size={21} />
                }
              </button>
            </div>
          </div>

          {authError && (
            <div style={authErrorStyle}>{authError}</div>
          )}

          {authMessage && (
            <div style={authSuccessStyle}>{authMessage}</div>
          )}

          <button
            style={{
              ...authButtonStyle,
              opacity: authBusy ? 0.65 : 1,
              cursor: authBusy ? 'wait' : 'pointer',
            }}
            onClick={handleAuth}
            disabled={authBusy}
          >
            {authBusy
              ? 'Зачекайте...'
              : authMode === 'login'
                ? 'УВІЙТИ В СИСТЕМУ'
                : 'СТВОРИТИ АКАУНТ'}
            {!authBusy && <ArrowUpRight size={19} />}
          </button>

          <div style={authSwitchDividerStyle}>
            <span />
            <small>АБО</small>
            <span />
          </div>

          <button
            style={authSwitchStyle}
            onClick={() => {
              setAuthMode(
                authMode === 'login' ? 'signup' : 'login'
              )
              setAuthError('')
              setAuthMessage('')
              setShowPassword(false)
            }}
          >
            {authMode === 'login'
              ? 'Ще не маєте акаунта? Зареєструватися'
              : 'Вже маєте акаунт? Увійти'}
          </button>

          <div style={authSecurityStyle}>
            <Lock size={14} />
            <span>Особисті дані захищені</span>
          </div>

          <div style={authFooterStyle}>
            NORDWAY LOGISTICS © 2026
          </div>
        </div>
      </div>
    )
  }

  if (!dataReady) {
    return (
      <div style={authPageStyle}>
        <div style={authCardStyle}>
          <div style={authLogoStyle}>N</div>
          <div style={authBrandStyle}>NORDWAY</div>
          <div style={authSubtitleStyle}>LOGISTICS 2.0</div>

          <div style={authLoadingStyle}>
            {saveMessage || 'Завантажуємо ваш особистий простір...'}
          </div>

          {saveMessage.startsWith('Помилка') && (
            <button
              style={authButtonStyle}
              onClick={() => window.location.reload()}
            >
              Спробувати ще раз
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">N</div>

          <div>
            <strong>NORDWAY</strong>
            <small>LOGISTICS 2.0</small>
          </div>

          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">РОБОЧИЙ ПРОСТІР</div>

        <nav>
          {navItems.map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.id}
                className={`nav-item ${active === item.id ? 'active' : ''}`}
                onClick={() => {
                  setActive(item.id)
                  setSelectedLoad(null)
                  setMobileMenu(false)
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>

                {item.id === 'active' && activeLoads.length > 0 && (
                  <b className="nav-count">{activeLoads.length}</b>
                )}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="training-badge">
            <GraduationCap size={20} />
            <div>
              <strong>Навчальний режим</strong>
              <small>{saveMessage || 'Хмарне збереження активне'}</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu />
          </button>

          <div className="topbar-title">
            NORDWAY <span>LOGISTICS</span>
          </div>

          <div className="topbar-right">
            <span className="mode-label">НАВЧАЛЬНИЙ РЕЖИМ</span>

            <span style={{ fontSize: 12, color: '#94a3b8' }}>
              <User
                size={14}
                style={{ verticalAlign: 'middle' }}
              />
              {' '}{user.email}
            </span>

            <button
              className="icon-button"
              title="Вийти з акаунта"
              onClick={handleLogout}
            >
              <LogOut size={19} />
            </button>

            <button className="icon-button">
              <Bell size={19} />
            </button>
          </div>
        </header>

        <div className="page-content">

          {active === 'dashboard' && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">ПАНЕЛЬ КЕРУВАННЯ</span>
                  <h1>Вітаємо в NORDWAY</h1>
                  <p>
                    Керуйте перевезеннями та розвивайте навички диспетчера.
                  </p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>Баланс компанії</span>
                  <strong>€25 000</strong>
                  <small>
                    <CircleDollarSign size={15} /> Віртуальні кошти
                  </small>
                </div>

                <div className="stat-card">
                  <span>Активні замовлення</span>
                  <strong>{activeLoads.length}</strong>
                  <small>
                    <Truck size={15} /> Прийняті перевезення
                  </small>
                </div>

                <div className="stat-card">
                  <span>Угоди</span>
                  <strong>{accepted.length}</strong>
                  <small>
                    <CheckCircle size={15} /> Прийняті вантажі
                  </small>
                </div>

                <div className="stat-card">
                  <span>Ринок</span>
                  <strong>EU / US</strong>
                  <small>
                    <Globe size={15} /> Два напрямки
                  </small>
                </div>
              </div>

              <div className="section-heading">
                <h2>Швидкий доступ</h2>
              </div>

              <div className="quick-grid">
                <button
                  className="quick-card"
                  onClick={() => setActive('loads')}
                >
                  <Package />
                  <strong>Біржа вантажів</strong>
                  <span>Знайти нові замовлення</span>
                  <ChevronRight />
                </button>

                <button
                  className="quick-card"
                  onClick={() => setActive('active')}
                >
                  <Truck />
                  <strong>Активні перевезення</strong>
                  <span>{activeLoads.length} прийнятих замовлень</span>
                  <ChevronRight />
                </button>

                <button
                  className="quick-card"
                  onClick={() => setActive('training')}
                >
                  <GraduationCap />
                  <strong>Навчання</strong>
                  <span>Розвивайте навички диспетчера</span>
                  <ChevronRight />
                </button>
              </div>

              <div className="section-heading">
                <h2>Ваші активні перевезення</h2>
                <button
                  className="text-link"
                  onClick={() => setActive('active')}
                >
                  Усі перевезення <ArrowUpRight size={16} />
                </button>
              </div>

              {activeLoads.length === 0 ? (
                <div className="empty-state">
                  Поки немає активних замовлень. Перейдіть на біржу вантажів.
                </div>
              ) : (
                <div className="load-list">
                  {activeLoads.slice(0, 3).map(load => (
                    <button
                      className="active-load-row"
                      key={load.id}
                      onClick={() => openLoad(load)}
                    >
                      <div>
                        <strong>{load.from} → {load.to}</strong>
                        <small>{load.id} · {load.cargo}</small>
                      </div>
                      <span className="status-pill">
                        {activeStatus(load.id)}
                      </span>
                      <ChevronRight />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {active === 'loads' && !selectedLoad && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">ТРАНСПОРТНИЙ РИНОК</span>
                  <h1>Біржа вантажів</h1>
                  <p>
                    Обирайте замовлення та формуйте власний автопарк.
                  </p>
                </div>
              </div>

              <div className="market-tabs">
                <button
                  className={market === 'EU' ? 'selected' : ''}
                  onClick={() => setMarket('EU')}
                >
                  🇪🇺 Європа
                </button>

                <button
                  className={market === 'US' ? 'selected' : ''}
                  onClick={() => setMarket('US')}
                >
                  🇺🇸 США
                </button>
              </div>

              <div className="load-list">
                {loads
                  .filter(load =>
                    !accepted.includes(load.id) &&
                    !declined.includes(load.id)
                  )
                  .map(load => (
                    <div className="load-card" key={load.id}>
                      <div className="load-card-top">
                        <span className="load-id">{load.id}</span>
                        <span className="load-price">
                          {load.price.toLocaleString()}
                        </span>
                      </div>

                      <h3>
                        {load.from} <ArrowUpRight size={17} /> {load.to}
                      </h3>

                      <div className="load-meta">
                        <span>
                          <Package size={15} /> {load.cargo}
                        </span>
                        <span>
                          <Truck size={15} /> {load.weight}
                        </span>
                        <span>
                          <MapPin size={15} /> {load.distance}
                        </span>
                      </div>

                      <button
                        className="primary-button"
                        onClick={() => openLoad(load)}
                      >
                        Переглянути замовлення
                        <ChevronRight size={17} />
                      </button>
                    </div>
                  ))}

                {loads.filter(load =>
                  !accepted.includes(load.id) &&
                  !declined.includes(load.id)
                ).length === 0 && (
                  <div className="empty-state">
                    Нових замовлень у цьому ринку немає.
                  </div>
                )}
              </div>
            </>
          )}

          {active === 'active' && !selectedLoad && (
            <>
              <div className="page-heading">
                <div>
                  <span className="eyebrow">КОНТРОЛЬ ДОСТАВКИ</span>
                  <h1>Активні перевезення</h1>
                  <p>
                    Тут знаходяться всі вантажі, які ви прийняли.
                  </p>
                </div>
              </div>

              <div className="stats-grid compact">
                <div className="stat-card">
                  <span>Усього перевезень</span>
                  <strong>{activeLoads.length}</strong>
                </div>

                <div className="stat-card">
                  <span>Очікують завантаження</span>
                  <strong>
                    {activeLoads.filter(
                      load =>
                        activeStatus(load.id) === 'Очікує завантаження'
                    ).length}
                  </strong>
                </div>
              </div>

              {activeLoads.length === 0 ? (
                <div className="empty-state">
                  <Truck size={30} />
                  <h3>Активних перевезень поки немає</h3>
                  <p>Прийміть замовлення на біржі вантажів.</p>
                  <button
                    className="primary-button"
                    onClick={() => setActive('loads')}
                  >
                    Перейти на біржу вантажів
                    <ChevronRight size={17} />
                  </button>
                </div>
              ) : (
                <div className="load-list">
                  {activeLoads.map(load => (
                    <button
                      className="active-load-row"
                      key={load.id}
                      onClick={() => openLoad(load)}
                    >
                      <div>
                        <strong>{load.from} → {load.to}</strong>
                        <small>{load.id} · {load.cargo}</small>
                      </div>
                      <span className="status-pill">
                        {activeStatus(load.id)}
                      </span>
                      <ChevronRight />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          {selectedLoad && (
            <div className="load-detail">
              <button
                className="text-link"
                onClick={() => setSelectedLoad(null)}
              >
                <ArrowLeft size={17} /> Назад
              </button>

              <div className="page-heading">
                <div>
                  <span className="eyebrow">{selectedLoad.id}</span>
                  <h1>
                    {selectedLoad.from} → {selectedLoad.to}
                  </h1>
                  <p>{selectedLoad.cargo}</p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>Оплата</span>
                  <strong>{selectedLoad.price.toLocaleString()}</strong>
                </div>

                <div className="stat-card">
                  <span>Вага</span>
                  <strong>{selectedLoad.weight}</strong>
                </div>

                <div className="stat-card">
                  <span>Відстань</span>
                  <strong>{selectedLoad.distance}</strong>
                </div>

                <div className="stat-card">
                  <span>Транспорт</span>
                  <strong>{selectedLoad.type}</strong>
                </div>
              </div>

              <div className="load-card">
                <h2>Інформація про замовлення</h2>
                <p>
                  <strong>Маршрут:</strong> {selectedLoad.from} → {selectedLoad.to}
                </p>
                <p>
                  <strong>Вантаж:</strong> {selectedLoad.cargo}
                </p>
                <p>
                  <strong>Термін доставки:</strong> {selectedLoad.deadline}
                </p>
                <p>
                  <strong>Інструкції:</strong> {selectedLoad.description}
                </p>
              </div>

              {accepted.includes(selectedLoad.id) ? (
                <div className="load-card">
                  <h2>Статус перевезення</h2>

                  <p className="status-pill">
                    {activeStatus(selectedLoad.id)}
                  </p>

                  {statusesList.map(status => (
                    <button
                      key={status}
                      className="primary-button"
                      style={{ margin: 5 }}
                      onClick={() =>
                        changeStatus(selectedLoad.id, status)
                      }
                    >
                      {status}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="load-card">
                  <h2>Рішення диспетчера</h2>

                  <button
                    className="primary-button"
                    onClick={() => acceptLoad(selectedLoad)}
                  >
                    <CheckCircle size={17} />
                    Прийняти замовлення
                  </button>

                  <button
                    className="secondary-button"
                    style={{ marginLeft: 10 }}
                    onClick={() => declineLoad(selectedLoad)}
                  >
                    Відмовитися
                  </button>
                </div>
              )}
            </div>
          )}

          {active === 'carriers' && (
            <div className="page-heading">
              <div>
                <span className="eyebrow">АВТОПАРК</span>
                <h1>Перевізники</h1>
                <p>
                  Модуль перевізників буде додано в наступному етапі.
                </p>
              </div>
            </div>
          )}

          {active === 'routes' && (
            <div className="page-heading">
              <div>
                <span className="eyebrow">МОНІТОРИНГ</span>
                <h1>GPS та маршрути</h1>
                <p>
                  Модуль відстеження перевезень буде додано в наступному етапі.
                </p>
              </div>
            </div>
          )}

          {active === 'finance' && (
            <div className="page-heading">
              <div>
                <span className="eyebrow">ФІНАНСИ</span>
                <h1>Фінанси компанії</h1>
                <p>
                  Фінансовий модуль буде додано в наступному етапі.
                </p>
              </div>
            </div>
          )}

          {active === 'training' && (
            <div className="page-heading">
              <div>
                <span className="eyebrow">АКАДЕМІЯ NORDWAY</span>
                <h1>Навчання диспетчера</h1>
                <p>
                  Навчальні сценарії будуть додані в наступному етапі.
                </p>
              </div>
            </div>
          )}

          {active === 'mail' && (
            <div className="page-heading">
              <div>
                <span className="eyebrow">КОМУНІКАЦІЯ</span>
                <h1>Повідомлення</h1>
                <p>
                  Поштова система буде додана в наступному етапі.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

// Оновлений преміальний дизайн авторизації

const authPageStyle: CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
  boxSizing: 'border-box',
  background: 'radial-gradient(circle at 50% 0%, #1b3c68 0%, #0b1729 48%, #050b14 100%)',
  color: '#f8fafc',
}

const authCardStyle: CSSProperties = {
  width: '100%',
  maxWidth: 430,
  boxSizing: 'border-box',
  background: 'linear-gradient(145deg, #192d49, #101c30)',
  border: '1px solid #345071',
  borderRadius: 23,
  padding: '30px 28px',
  boxShadow: '0 25px 75px rgba(0,0,0,0.5)',
  textAlign: 'center',
}

const authLogoStyle: CSSProperties = {
  width: 68,
  height: 68,
  margin: '0 auto 15px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #2095ff, #0752c7)',
  color: '#ffffff',
  borderRadius: 19,
  fontSize: 36,
  fontWeight: 900,
  boxShadow: '0 8px 28px rgba(22,133,255,0.4)',
}

const authBrandStyle: CSSProperties = {
  fontSize: 27,
  fontWeight: 900,
  letterSpacing: 2,
  color: '#ffffff',
}

const authSubtitleStyle: CSSProperties = {
  color: '#83baff',
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: 2,
  marginTop: 6,
}

const authDividerStyle: CSSProperties = {
  height: 1,
  background: 'linear-gradient(90deg, transparent, #3d5e83, transparent)',
  margin: '23px 0',
}

const authHeadingStyle: CSSProperties = {
  color: '#ffffff',
  fontSize: 23,
  fontWeight: 800,
  margin: '0 0 8px',
}

const authDescriptionStyle: CSSProperties = {
  color: '#a9bdd6',
  fontSize: 14,
  margin: '0 0 25px',
}

const authFormStyle: CSSProperties = {
  textAlign: 'left',
}

const authLabelStyle: CSSProperties = {
  display: 'block',
  textAlign: 'left',
  fontSize: 13,
  fontWeight: 700,
  marginBottom: 9,
  color: '#e2edfb',
}

const authInputWrapStyle: CSSProperties = {
  position: 'relative',
  width: '100%',
  marginBottom: 19,
}

const authFieldIconStyle: CSSProperties = {
  position: 'absolute',
  left: 14,
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#82b7f5',
  pointerEvents: 'none',
}

const authInputStyle: CSSProperties = {
  width: '100%',
  height: 52,
  boxSizing: 'border-box',
  padding: '0 14px 0 45px',
  border: '1px solid #3b5879',
  borderRadius: 11,
  fontSize: 15,
  background: '#0b1729',
  color: '#ffffff',
  outline: 'none',
}

const authPasswordInputStyle: CSSProperties = {
  ...authInputStyle,
  paddingRight: 52,
}

const authEyeButtonStyle: CSSProperties = {
  position: 'absolute',
  right: 5,
  top: 0,
  height: 52,
  width: 44,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: 'none',
  background: 'transparent',
  color: '#8fc2ff',
  cursor: 'pointer',
}

const authButtonStyle: CSSProperties = {
  width: '100%',
  minHeight: 53,
  padding: '14px 17px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  background: 'linear-gradient(135deg, #168cff, #0752c7)',
  color: '#ffffff',
  border: '1px solid #329cff',
  borderRadius: 11,
  fontWeight: 800,
  fontSize: 15,
  letterSpacing: 0.5,
  cursor: 'pointer',
  boxShadow: '0 8px 25px rgba(22,133,255,0.3)',
}

const authSwitchDividerStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  margin: '22px 0 12px',
  color: '#7893b3',
}

const authSwitchStyle: CSSProperties = {
  width: '100%',
  marginTop: 4,
  padding: 11,
  border: '1px solid #35577e',
  background: '#172b45',
  color: '#8fc2ff',
  borderRadius: 10,
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 700,
}

const authSecurityStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 7,
  marginTop: 24,
  color: '#8da8c6',
  fontSize: 12,
}

const authFooterStyle: CSSProperties = {
  marginTop: 22,
  paddingTop: 16,
  borderTop: '1px solid #2b405b',
  color: '#607c9e',
  fontSize: 10,
  letterSpacing: 1.5,
}

const authLoadingStyle: CSSProperties = {
  color: '#b9cee8',
  fontSize: 14,
  marginTop: 22,
  lineHeight: 1.6,
}

const authErrorStyle: CSSProperties = {
  background: '#431c29',
  border: '1px solid #a83c55',
  color: '#ffb5c2',
  padding: 12,
  borderRadius: 9,
  fontSize: 13,
  marginBottom: 15,
  textAlign: 'left',
}

const authSuccessStyle: CSSProperties = {
  background: '#123b32',
  border: '1px solid #237d62',
  color: '#a7f3d0',
  padding: 12,
  borderRadius: 9,
  fontSize: 13,
  marginBottom: 15,
  textAlign: 'left',
}
