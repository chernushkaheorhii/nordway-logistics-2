
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  LayoutDashboard, Truck, Package, Map, Wallet,
  GraduationCap, Mail, Bell, Menu, ArrowUpRight,
  ChevronRight, Globe, CircleDollarSign, X,
  CheckCircle, MapPin, ArrowLeft, LogOut, Lock, User,
  Eye, EyeOff, Clock, FileText, Navigation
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

const authPageStyle: CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px 15px',
  background: 'radial-gradient(circle at 50% 0%, #1b3c68 0%, #0b1729 48%, #050b14 100%)',
}

const authCardStyle: CSSProperties = {
  width: '100%',
  maxWidth: 430,
  padding: '30px 28px',
  borderRadius: 23,
  border: '1px solid #345071',
  background: 'linear-gradient(145deg, #192d49, #101c30)',
  boxShadow: '0 25px 70px rgba(0,0,0,.4)',
  textAlign: 'center',
}

const authLogoStyle: CSSProperties = {
  width: 68,
  height: 68,
  margin: '0 auto 17px',
  display: 'grid',
  placeItems: 'center',
  borderRadius: 19,
  background: 'linear-gradient(135deg,#2785ed,#1550a8)',
  color: '#fff',
  fontSize: 39,
  fontWeight: 900,
}

const authBrandStyle: CSSProperties = {
  color: '#ffffff',
  fontSize: 27,
  fontWeight: 900,
  letterSpacing: 2,
  margin: 0,
}

const authSubtitleStyle: CSSProperties = {
  color: '#83baff',
  fontSize: 10,
  fontWeight: 700,
  letterSpacing: 2,
  marginTop: 7,
}

const authDividerStyle: CSSProperties = {
  height: 1,
  background: '#345071',
  margin: '25px 0',
}

const authHeadingStyle: CSSProperties = {
  color: '#4da3ff',
  fontSize: 23,
  fontWeight: 800,
  margin: '0 0 8px',
}

const authDescriptionStyle: CSSProperties = {
  color: '#a8bad0',
  fontSize: 12,
  margin: '0 0 25px',
}

const authFormStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'left',
  gap: 10,
}

const authLabelStyle: CSSProperties = {
  color: '#c8d8eb',
  fontSize: 11,
  fontWeight: 700,
  marginTop: 8,
}

const authInputWrapStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  minHeight: 49,
  borderRadius: 9,
  border: '1px solid #385474',
  background: '#0c192b',
  padding: '0 12px',
}

const authFieldIconStyle: CSSProperties = {
  color: '#79b9f5',
  flexShrink: 0,
}

const authInputStyle: CSSProperties = {
  width: '100%',
  minWidth: 0,
  border: 0,
  outline: 0,
  background: 'transparent',
  color: '#fff',
  padding: '13px 10px',
  fontSize: 13,
}

const authPasswordInputStyle: CSSProperties = {
  ...authInputStyle,
  paddingRight: 5,
}

const authEyeButtonStyle: CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  border: 0,
  background: 'transparent',
  color: '#8dbce9',
  padding: 7,
}

const authButtonStyle: CSSProperties = {
  width: '100%',
  minHeight: 49,
  marginTop: 22,
  border: 0,
  borderRadius: 9,
  background: 'linear-gradient(135deg,#2785ed,#1550a8)',
  color: '#fff',
  fontSize: 12,
  fontWeight: 800,
  letterSpacing: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 9,
}

const authSwitchDividerStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  margin: '22px 0',
  color: '#8299b5',
}

const authSwitchStyle: CSSProperties = {
  border: 0,
  background: 'transparent',
  color: '#78baff',
  fontSize: 11,
  fontWeight: 700,
  padding: 8,
}

const authSecurityStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 7,
  color: '#7f9ab8',
  fontSize: 10,
  marginTop: 24,
}

const authFooterStyle: CSSProperties = {
  color: '#526b89',
  fontSize: 9,
  letterSpacing: 1,
  marginTop: 25,
}

const authLoadingStyle: CSSProperties = {
  color: '#a8bad0',
  fontSize: 12,
  marginTop: 25,
  lineHeight: 1.7,
}

const authErrorStyle: CSSProperties = {
  background: '#48212a',
  border: '1px solid #87404c',
  color: '#ffb5c0',
  padding: 11,
  borderRadius: 8,
  fontSize: 11,
  textAlign: 'left',
  marginTop: 15,
  lineHeight: 1.6,
}

const authSuccessStyle: CSSProperties = {
  background: '#12372f',
  border: '1px solid #276c59',
  color: '#9be5c9',
  padding: 11,
  borderRadius: 8,
  fontSize: 11,
  textAlign: 'left',
  marginTop: 15,
  lineHeight: 1.6,
}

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
            emailRedirectTo: window.location.origin + window.location.pathname,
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

  const activeStatus = (id: string) =>
    statuses[id] || 'Очікує завантаження'

  const openLoad = (load: Load) => {
    setSelectedLoad(load)
  }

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
            {authMode === 'login' ? 'Вхід в акаунт' : 'Створення акаунта'}
          </h2>

          <p style={authDescriptionStyle}>
            Ваш особистий простір диспетчера
          </p>

          <div style={authFormStyle}>
            <label style={authLabelStyle}>Електронна пошта</label>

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

            <label style={authLabelStyle}>Пароль</label>

            <div style={authInputWrapStyle}>
              <Lock size={19} style={authFieldIconStyle} />
              <input
                style={authPasswordInputStyle}
                type={showPassword ? 'text' : 'password'}
                placeholder="Мінімум 6 символів"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAuth()
                }}
              />

              <button
                type="button"
                style={authEyeButtonStyle}
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Приховати пароль' : 'Показати пароль'}
              >
                {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
              </button>
            </div>
          </div>

          {authError && <div style={authErrorStyle}>{authError}</div>}
          {authMessage && <div style={authSuccessStyle}>{authMessage}</div>}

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
            <span style={{ flex: 1, height: 1, background: '#345071' }} />
            <small>АБО</small>
            <span style={{ flex: 1, height: 1, background: '#345071' }} />
          </div>

          <button
            style={authSwitchStyle}
            onClick={() => {
              setAuthMode(authMode === 'login' ? 'signup' : 'login')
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

          <div style={authFooterStyle}>NORDWAY LOGISTICS © 2026</div>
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
                        <div>
              <h1>
                {selectedLoad
                  ? 'Деталі вантажу'
                  : navItems.find(item => item.id === active)?.label || 'Головна'}
              </h1>
              <p>NORDWAY LOGISTICS · Робочий простір диспетчера</p>
            </div>
          </div>

          <div className="topbar-actions">
            <div className="save-indicator">
              <span className="status-dot" />
              <span>{saveMessage || 'Хмарне збереження'}</span>
            </div>

            <button className="icon-button" title="Повідомлення">
              <Bell size={19} />
            </button>

            <button
              className="icon-button"
              title="Вийти з акаунта"
              onClick={handleLogout}
            >
              <LogOut size={19} />
            </button>
          </div>
        </header>

        <div className="content-area">
          {selectedLoad ? (
            <div className="load-details">
              <button
                className="back-button"
                onClick={() => setSelectedLoad(null)}
              >
                <ArrowLeft size={18} />
                Назад до списку
              </button>

              <div className="section-heading">
                <div>
                  <span className="eyebrow">ВАНТАЖ {selectedLoad.id}</span>
                  <h2>{selectedLoad.cargo}</h2>
                </div>
                <span className="load-price">
                  ${selectedLoad.price.toLocaleString('en-US')}
                </span>
              </div>

              <div className="details-card">
                <div className="route-line">
                  <div className="route-point">
                    <MapPin size={22} />
                    <div>
                      <small>ЗАВАНТАЖЕННЯ</small>
                      <h3>{selectedLoad.from}</h3>
                    </div>
                  </div>

                  <div className="route-arrow">
                    <ArrowRightIcon />
                  </div>

                  <div className="route-point">
                    <MapPin size={22} />
                    <div>
                      <small>РОЗВАНТАЖЕННЯ</small>
                      <h3>{selectedLoad.to}</h3>
                    </div>
                  </div>
                </div>

                <div className="details-grid">
                  <div>
                    <small>ВАНТАЖ</small>
                    <strong>{selectedLoad.cargo}</strong>
                  </div>
                  <div>
                    <small>ВАГА</small>
                    <strong>{selectedLoad.weight}</strong>
                  </div>
                  <div>
                    <small>ТИП ТРАНСПОРТУ</small>
                    <strong>{selectedLoad.type}</strong>
                  </div>
                  <div>
                    <small>ВІДСТАНЬ</small>
                    <strong>{selectedLoad.distance}</strong>
                  </div>
                  <div>
                    <small>ДЕДЛАЙН</small>
                    <strong>{selectedLoad.deadline}</strong>
                  </div>
                  <div>
                    <small>ОПЛАТА</small>
                    <strong>${selectedLoad.price.toLocaleString('en-US')}</strong>
                  </div>
                </div>

                <div className="description-block">
                  <h3>Опис вантажу</h3>
                  <p>{selectedLoad.description}</p>
                </div>

                <div className="details-actions">
                  <button
                    className="primary-button"
                    onClick={() => acceptLoad(selectedLoad)}
                    disabled={accepted.includes(selectedLoad.id)}
                  >
                    <CheckCircle size={18} />
                    {accepted.includes(selectedLoad.id)
                      ? 'Вже прийнято'
                      : 'Прийняти замовлення'}
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => declineLoad(selectedLoad)}
                  >
                    <X size={18} />
                    Відмовитися
                  </button>
                </div>
              </div>
            </div>
          ) : active === 'dashboard' ? (
            <>
              <div className="welcome-section">
                <div>
                  <span className="eyebrow">ПАНЕЛЬ ДИСПЕТЧЕРА</span>
                  <h2>Вітаємо в NORDWAY!</h2>
                  <p>Керуйте перевезеннями та відстежуйте робочі показники.</p>
                </div>
                <div className="welcome-icon">
                  <Navigation size={34} />
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon blue">
                    <Package size={21} />
                  </div>
                  <div>
                    <small>Доступні вантажі</small>
                    <strong>{loads.length}</strong>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">
                    <Truck size={21} />
                  </div>
                  <div>
                    <small>Активні перевезення</small>
                    <strong>{activeLoads.length}</strong>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon purple">
                    <CheckCircle size={21} />
                  </div>
                  <div>
                    <small>Виконані доставки</small>
                    <strong>
                      {activeLoads.filter(
                        load => activeStatus(load.id) === 'Доставлено'
                      ).length}
                    </strong>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    <CircleDollarSign size={21} />
                  </div>
                  <div>
                    <small>Сума прийнятих вантажів</small>
                    <strong>
                      ${activeLoads.reduce((sum, load) => sum + load.price, 0).toLocaleString('en-US')}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="dashboard-grid">
                <div className="panel">
                  <div className="section-heading">
                    <div>
                      <h2>Швидкий доступ</h2>
                      <p>Основні інструменти диспетчера</p>
                    </div>
                  </div>

                  <div className="quick-actions">
                    <button onClick={() => setActive('loads')}>
                      <Package size={21} />
                      <span>
                        <strong>Біржа вантажів</strong>
                        <small>Переглянути замовлення</small>
                      </span>
                      <ChevronRight size={18} />
                    </button>

                    <button onClick={() => setActive('active')}>
                      <Truck size={21} />
                      <span>
                        <strong>Мої перевезення</strong>
                        <small>Керувати активними рейсами</small>
                      </span>
                      <ChevronRight size={18} />
                    </button>

                    <button onClick={() => setActive('training')}>
                      <GraduationCap size={21} />
                      <span>
                        <strong>Навчання</strong>
                        <small>Розвивати навички диспетчера</small>
                      </span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                <div className="panel">
                  <div className="section-heading">
                    <div>
                      <h2>Ваш профіль</h2>
                      <p>Інформація облікового запису</p>
                    </div>
                    <User size={22} />
                  </div>

                  <div className="profile-info">
                    <div className="profile-avatar">
                      <User size={25} />
                    </div>
                    <div>
                      <strong>Диспетчер NORDWAY</strong>
                      <small>{user.email}</small>
                    </div>
                  </div>

                  <div className="profile-status">
                    <CheckCircle size={17} />
                    Акаунт авторизовано
                  </div>
                </div>
              </div>

              <div className="panel">
                <div className="section-heading">
                  <div>
                    <h2>Ваші активні перевезення</h2>
                    <p>Останні прийняті замовлення</p>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setActive('active')}
                  >
                    Усі перевезення <ChevronRight size={16} />
                  </button>
                </div>

                {activeLoads.length === 0 ? (
                  <div className="empty-state">
                    <Package size={30} />
                    <h3>Поки немає активних перевезень</h3>
                    <p>Перейдіть на біржу та прийміть перше замовлення.</p>
                    <button
                      className="primary-button"
                      onClick={() => setActive('loads')}
                    >
                      Відкрити біржу
                    </button>
                  </div>
                ) : (
                  <div className="active-list">
                    {activeLoads.slice(0, 4).map(load => (
                      <div className="active-row" key={load.id}>
                        <div>
                          <strong>{load.from} → {load.to}</strong>
                          <small>{load.id} · {load.cargo}</small>
                        </div>
                        <span className="status-label">
                          {activeStatus(load.id)}
                        </span>
                        <button
                          className="small-action"
                          onClick={() => setActive('active')}
                        >
                          Деталі <ChevronRight size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : active === 'loads' ? (
            <>
              <div className="section-heading">
                <div>
                  <span className="eyebrow">ТРАНСПОРТНА БІРЖА</span>
                  <h2>Доступні вантажі</h2>
                  <p>Обирайте замовлення для перевезення.</p>
                </div>
              </div>

              <div className="market-switch">
                <button
                  className={market === 'EU' ? 'selected' : ''}
                  onClick={() => setMarket('EU')}
                >
                  <Globe size={17} /> Європа
                </button>
                <button
                  className={market === 'US' ? 'selected' : ''}
                  onClick={() => setMarket('US')}
                >
                  <Globe size={17} /> США
                </button>
              </div>

              <div className="loads-grid">
                {loads.filter(load =>
                  !accepted.includes(load.id) &&
                  !declined.includes(load.id)
                ).map(load => (
                  <div className="load-card" key={load.id}>
                    <div className="load-card-top">
                      <span>{load.id}</span>
                      <strong>${load.price.toLocaleString('en-US')}</strong>
                    </div>

                    <div className="load-route">
                      <div>
                        <MapPin size={17} />
                        <strong>{load.from}</strong>
                      </div>
                      <div className="route-connector" />
                      <div>
                        <MapPin size={17} />
                        <strong>{load.to}</strong>
                      </div>
                    </div>

                    <div className="load-card-info">
                      <span><Package size={15} /> {load.cargo}</span>
                      <span><Truck size={15} /> {load.weight}</span>
                      <span><Navigation size={15} /> {load.distance}</span>
                      <span><Clock size={15} /> {load.deadline}</span>
                    </div>

                    <button
                      className="primary-button full-button"
                      onClick={() => openLoad(load)}
                    >
                      Переглянути замовлення
                      <ArrowUpRight size={17} />
                    </button>
                  </div>
                ))}
              </div>

              {loads.filter(load =>
                !accepted.includes(load.id) &&
                !declined.includes(load.id)
              ).length === 0 && (
                <div className="empty-state">
                  <Package size={30} />
                  <h3>Немає доступних вантажів</h3>
                  <p>Ви переглянули всі замовлення в цьому розділі.</p>
                </div>
              )}
            </>
          ) : active === 'active' ? (
            <>
              <div className="section-heading">
                <div>
                  <span className="eyebrow">КОНТРОЛЬ ПЕРЕВЕЗЕНЬ</span>
                  <h2>Активні перевезення</h2>
                  <p>Оновлюйте статус кожного замовлення.</p>
                </div>
              </div>

              {activeLoads.length === 0 ? (
                <div className="empty-state">
                  <Truck size={32} />
                  <h3>Активних перевезень поки немає</h3>
                  <p>Прийміть замовлення на біржі, щоб воно з'явилося тут.</p>
                  <button
                    className="primary-button"
                    onClick={() => setActive('loads')}
                  >
                    Перейти на біржу
                  </button>
                </div>
              ) : (
                <div className="active-list">
                  {activeLoads.map(load => (
                    <div className="active-card" key={load.id}>
                      <div className="active-card-heading">
                        <div>
                          <span className="eyebrow">{load.id}</span>
                          <h3>{load.from} → {load.to}</h3>
                          <p>{load.cargo} · {load.weight}</p>
                        </div>
                        <strong>${load.price.toLocaleString('en-US')}</strong>
                      </div>

                      <div className="status-control">
                        <label htmlFor={`status-${load.id}`}>
                          Статус перевезення
                        </label>
                        <select
                          id={`status-${load.id}`}
                          value={activeStatus(load.id)}
                          onChange={e => changeStatus(load.id, e.target.value)}
                        >
                          {statusesList.map(status => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="active-card-actions">
                        <button
                          className="secondary-button"
                          onClick={() => openLoad(load)}
                        >
                          <FileText size={17} />
                          Деталі вантажу
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <PlaceholderPage
              title={navItems.find(item => item.id === active)?.label || 'Розділ'}
              description="Цей модуль буде доданий у наступному етапі розробки NORDWAY LOGISTICS 2.0."
              icon={
                active === 'carriers' ? <Truck size={34} /> :
                active === 'routes' ? <Map size={34} /> :
                active === 'finance' ? <Wallet size={34} /> :
                active === 'training' ? <GraduationCap size={34} /> :
                <Mail size={34} />
              }
              onBack={() => setActive('dashboard')}
            />
          )}
        </div>
      </main>

      {mobileMenu && (
        <div
          className="mobile-overlay"
          onClick={() => setMobileMenu(false)}
        />
      )}
    </div>
  )
}

function ArrowRightIcon() {
  return <ArrowUpRight size={20} />
}

function PlaceholderPage({
  title,
  description,
  icon,
  onBack,
}: {
  title: string
  description: string
  icon: any
  onBack: () => void
}) {
  return (
    <div className="placeholder-page">
      <div className="placeholder-icon">{icon}</div>
      <span className="eyebrow">NORDWAY LOGISTICS 2.0</span>
      <h2>{title}</h2>
      <p>{description}</p>
      <button className="primary-button" onClick={onBack}>
        <ArrowLeft size={17} />
        На головну
      </button>
    </div>
  )
}
         
