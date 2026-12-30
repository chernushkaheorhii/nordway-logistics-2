
import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  LayoutDashboard,
  Truck,
  Package,
  Map,
  Wallet,
  GraduationCap,
  Mail,
  Bell,
  Menu,
  ArrowUpRight,
  ChevronRight,
  Globe,
  CircleDollarSign,
  X,
  CheckCircle,
  MapPin,
  ArrowLeft,
  LogOut,
  Lock,
  User,
  Eye,
  EyeOff,
  Clock,
  FileText,
  Navigation,
  Search,
  Plus,
  Settings,
  Users,
  BookOpen,
  BarChart3,
  ShieldCheck,
  Building2,
  AlertCircle,
  RefreshCw,
  Check,
  Ban
} from 'lucide-react'

import { supabase } from './supabase'
import './style.css'

type Load = {
  id: string
  from: string
  to: string
  company: string
  price: number
  currency: string
  weight: string
  date: string
  distance: string
  type: string
  country: string
}

type Status = 'Очікує' | 'В дорозі' | 'Завантажено' | 'Доставлено'

type UserData = {
  accepted: string[]
  declined: string[]
  statuses: Record<string, Status>
}

const initialData: UserData = {
  accepted: [],
  declined: [],
  statuses: {}
}

const europeanLoads: Load[] = [
  {
    id: 'NW-2041',
    from: 'Warsaw, Poland',
    to: 'Berlin, Germany',
    company: 'Euro Cargo Group',
    price: 1250,
    currency: 'EUR',
    weight: '18 000 kg',
    date: '30.12.2026',
    distance: '575 km',
    type: 'General cargo',
    country: 'Europe'
  },
  {
    id: 'NW-2042',
    from: 'Prague, Czechia',
    to: 'Paris, France',
    company: 'Global Transport',
    price: 2100,
    currency: 'EUR',
    weight: '21 000 kg',
    date: '31.12.2026',
    distance: '885 km',
    type: 'Pallets',
    country: 'Europe'
  },
  {
    id: 'NW-2043',
    from: 'Lviv, Ukraine',
    to: 'Munich, Germany',
    company: 'Nord Freight',
    price: 1850,
    currency: 'EUR',
    weight: '20 000 kg',
    date: '02.01.2027',
    distance: '1120 km',
    type: 'General cargo',
    country: 'Europe'
  },
  {
    id: 'NW-2044',
    from: 'Budapest, Hungary',
    to: 'Vienna, Austria',
    company: 'Central Logistics',
    price: 780,
    currency: 'EUR',
    weight: '12 000 kg',
    date: '03.01.2027',
    distance: '243 km',
    type: 'Pallets',
    country: 'Europe'
  },
  {
    id: 'NW-2045',
    from: 'Amsterdam, Netherlands',
    to: 'Milan, Italy',
    company: 'Trans Europe',
    price: 2400,
    currency: 'EUR',
    weight: '22 000 kg',
    date: '04.01.2027',
    distance: '1050 km',
    type: 'General cargo',
    country: 'Europe'
  },
  {
    id: 'NW-2046',
    from: 'Hamburg, Germany',
    to: 'Brussels, Belgium',
    company: 'Fast Road Logistics',
    price: 950,
    currency: 'EUR',
    weight: '15 000 kg',
    date: '05.01.2027',
    distance: '490 km',
    type: 'Refrigerated',
    country: 'Europe'
  }
]

const americanLoads: Load[] = [
  {
    id: 'US-3101',
    from: 'New York, NY',
    to: 'Chicago, IL',
    company: 'American Freight',
    price: 2800,
    currency: 'USD',
    weight: '20 000 kg',
    date: '30.12.2026',
    distance: '1270 km',
    type: 'General cargo',
    country: 'USA'
  },
  {
    id: 'US-3102',
    from: 'Los Angeles, CA',
    to: 'Phoenix, AZ',
    company: 'West Transport',
    price: 1450,
    currency: 'USD',
    weight: '16 000 kg',
    date: '31.12.2026',
    distance: '600 km',
    type: 'Pallets',
    country: 'USA'
  },
  {
    id: 'US-3103',
    from: 'Dallas, TX',
    to: 'Houston, TX',
    company: 'Texas Cargo',
    price: 850,
    currency: 'USD',
    weight: '14 000 kg',
    date: '02.01.2027',
    distance: '385 km',
    type: 'General cargo',
    country: 'USA'
  },
  {
    id: 'US-3104',
    from: 'Miami, FL',
    to: 'Atlanta, GA',
    company: 'Southern Logistics',
    price: 1900,
    currency: 'USD',
    weight: '19 000 kg',
    date: '03.01.2027',
    distance: '970 km',
    type: 'Refrigerated',
    country: 'USA'
  },
  {
    id: 'US-3105',
    from: 'Seattle, WA',
    to: 'Portland, OR',
    company: 'Pacific Freight',
    price: 1100,
    currency: 'USD',
    weight: '12 000 kg',
    date: '04.01.2027',
    distance: '280 km',
    type: 'Pallets',
    country: 'USA'
  },
  {
    id: 'US-3106',
    from: 'Boston, MA',
    to: 'Washington, DC',
    company: 'East Coast Cargo',
    price: 1650,
    currency: 'USD',
    weight: '18 000 kg',
    date: '05.01.2027',
    distance: '725 km',
    type: 'General cargo',
    country: 'USA'
  }
]

const navigation = [
  { id: 'dashboard', label: 'Панель керування', icon: LayoutDashboard },
  { id: 'loads', label: 'Ринок вантажів', icon: Package },
  { id: 'transports', label: 'Мої перевезення', icon: Truck },
  { id: 'routes', label: 'Маршрути', icon: Map },
  { id: 'finance', label: 'Фінанси', icon: Wallet },
  { id: 'training', label: 'Навчання', icon: GraduationCap },
  { id: 'messages', label: 'Повідомлення', icon: Mail }
]

export default function App() {
  const [session, setSession] = useState<any>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [authSubmitting, setAuthSubmitting] = useState(false)

  const [activePage, setActivePage] = useState('dashboard')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeMarket, setActiveMarket] = useState<'Europe' | 'USA'>('Europe')
  const [searchQuery, setSearchQuery] = useState('')

  const [accepted, setAccepted] = useState<string[]>([])
  const [declined, setDeclined] = useState<string[]>([])
  const [statuses, setStatuses] = useState<Record<string, Status>>({})
  const [selectedLoad, setSelectedLoad] = useState<Load | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [dataLoaded, setDataLoaded] = useState(false)

  const user = session?.user

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return

      if (error) {
        console.error('Session error:', error.message)
      }

      setSession(data.session)
      setAuthLoading(false)
    })

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (!mounted) return
      setSession(newSession)
      setAuthLoading(false)
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!user) {
      setAccepted([])
      setDeclined([])
      setStatuses({})
      setDataLoaded(false)
      return
    }

    let cancelled = false

    const loadUserData = async () => {
      setDataLoaded(false)

      const { data, error } = await supabase
        .from('user_data')
        .select('data')
        .eq('user_id', user.id)
        .maybeSingle()

      if (cancelled) return

      if (error) {
        console.error('Loading user data:', error.message)
      }

      const saved = data?.data as UserData | undefined

      setAccepted(saved?.accepted ?? [])
      setDeclined(saved?.declined ?? [])
      setStatuses(saved?.statuses ?? {})
      setDataLoaded(true)
    }

    loadUserData()

    return () => {
      cancelled = true
    }
  }, [user?.id])

  useEffect(() => {
    if (!user || !dataLoaded) return

    const saveData = async () => {
      setSaving(true)

      const { error } = await supabase
        .from('user_data')
        .upsert(
          {
            user_id: user.id,
            data: {
              accepted,
              declined,
              statuses
            },
            updated_at: new Date().toISOString()
          },
          { onConflict: 'user_id' }
        )

      if (error) {
        console.error('Saving user data:', error.message)
      }

      setSaving(false)
    }

    const timeout = window.setTimeout(saveData, 500)

    return () => window.clearTimeout(timeout)
  }, [accepted, declined, statuses, user?.id, dataLoaded])

  const handleAuth = async () => {
    setAuthError('')
    setAuthMessage('')

    if (!email.trim() || !password.trim()) {
      setAuthError('Заповніть електронну пошту та пароль.')
      return
    }

    if (authMode === 'register' && !fullName.trim()) {
      setAuthError("Введіть своє ім'я.")
      return
    }

    setAuthSubmitting(true)

    try {
      if (authMode === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim()
            }
          }
        })

        if (error) throw error

        if (!data.session) {
          setAuthMessage(
            'Реєстрацію створено. Перевірте пошту та підтвердьте адресу.'
          )
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        })

        if (error) throw error
      }
    } catch (error: any) {
      setAuthError(error.message || 'Сталася помилка авторизації.')
    } finally {
      setAuthSubmitting(false)
    }
  }

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      setAuthError(error.message)
    }

    setActivePage('dashboard')
  }

  const allLoads = [...europeanLoads, ...americanLoads]

  const currentLoads =
    activeMarket === 'Europe' ? europeanLoads : americanLoads

  const filteredLoads = currentLoads.filter(load => {
    const query = searchQuery.toLowerCase()

    return (
      load.id.toLowerCase().includes(query) ||
      load.from.toLowerCase().includes(query) ||
      load.to.toLowerCase().includes(query) ||
      load.company.toLowerCase().includes(query)
    )
  })

  const activeLoads = allLoads.filter(load =>
    accepted.includes(load.id)
  )

  const availableLoads = allLoads.filter(
    load =>
      !accepted.includes(load.id) &&
      !declined.includes(load.id)
  )

  const acceptLoad = (id: string) => {
    setAccepted(prev =>
      prev.includes(id) ? prev : [...prev, id]
    )

    setDeclined(prev => prev.filter(item => item !== id))

    setStatuses(prev => ({
      ...prev,
      [id]: 'Очікує'
    }))

    setModalOpen(false)
    setSelectedLoad(null)
  }

  const declineLoad = (id: string) => {
    setDeclined(prev =>
      prev.includes(id) ? prev : [...prev, id]
    )

    setAccepted(prev => prev.filter(item => item !== id))

    setModalOpen(false)
    setSelectedLoad(null)
  }

  const updateStatus = (id: string, status: Status) => {
    setStatuses(prev => ({
      ...prev,
      [id]: status
    }))
  }

  const openLoad = (load: Load) => {
    setSelectedLoad(load)
    setModalOpen(true)
  }

  const formatMoney = (amount: number, currency: string) =>
    new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 0
    }).format(amount) + ' ' + currency

  const getStatusColor = (status: Status) => {
    switch (status) {
      case 'Доставлено':
        return '#16a34a'
      case 'В дорозі':
        return '#2563eb'
      case 'Завантажено':
        return '#d97706'
      default:
        return '#64748b'
    }
  }

  const pageTitle =
    navigation.find(item => item.id === activePage)?.label ||
    'Панель керування'

  const cardStyle: CSSProperties = {
    background: '#ffffff',
    border: '1px solid #e8edf3',
    borderRadius: 16,
    padding: 20
  }

  const mutedText: CSSProperties = {
    color: '#64748b',
    fontSize: 13
  }
  
  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f4f7fb',
        color: '#17365d'
      }}>
        <div style={{ textAlign: 'center' }}>
          <RefreshCw size={34} className="spin" />
          <h2>NORDWAY LOGISTICS</h2>
          <p>Завантаження платформи...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        background: 'linear-gradient(135deg,#071b35,#123e69)',
        fontFamily: 'Inter,Arial,sans-serif'
      }}>
        <div style={{
          width: '100%',
          maxWidth: 440,
          background: '#fff',
          borderRadius: 22,
          padding: 32,
          boxShadow: '0 25px 70px rgba(0,0,0,.25)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{
              width: 64,
              height: 64,
              margin: '0 auto 16px',
              borderRadius: 18,
              background: '#123e69',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Truck size={34} />
            </div>
            <h1 style={{
              color: '#123e69',
              fontSize: 23,
              margin: 0,
              letterSpacing: 1
            }}>
              NORDWAY LOGISTICS
            </h1>
            <p style={{ color: '#64748b', fontSize: 13 }}>
              Logistics education & management platform
            </p>
          </div>

          <div style={{
            display: 'flex',
            background: '#f1f5f9',
            borderRadius: 10,
            padding: 4,
            marginBottom: 24
          }}>
            <button
              onClick={() => {
                setAuthMode('login')
                setAuthError('')
                setAuthMessage('')
              }}
              style={{
                flex: 1,
                padding: 11,
                border: 0,
                borderRadius: 8,
                cursor: 'pointer',
                background: authMode === 'login' ? '#fff' : 'transparent',
                color: authMode === 'login' ? '#123e69' : '#64748b',
                fontWeight: 700
              }}
            >
              Вхід
            </button>
            <button
              onClick={() => {
                setAuthMode('register')
                setAuthError('')
                setAuthMessage('')
              }}
              style={{
                flex: 1,
                padding: 11,
                border: 0,
                borderRadius: 8,
                cursor: 'pointer',
                background: authMode === 'register' ? '#fff' : 'transparent',
                color: authMode === 'register' ? '#123e69' : '#64748b',
                fontWeight: 700
              }}
            >
              Реєстрація
            </button>
          </div>

          {authMode === 'register' && (
            <div style={{ marginBottom: 16 }}>
              <label style={mutedText}>Повне ім'я</label>
              <div style={{ position: 'relative', marginTop: 7 }}>
                <User size={18} style={{
                  position: 'absolute',
                  left: 13,
                  top: 13,
                  color: '#94a3b8'
                }} />
                <input
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Ваше ім'я"
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '13px 13px 13px 42px',
                    border: '1px solid #dbe3ed',
                    borderRadius: 9,
                    outlineColor: '#2563eb'
                  }}
                />
              </div>
            </div>
          )}

          <div style={{ marginBottom: 16 }}>
            <label style={mutedText}>Електронна пошта</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="name@example.com"
              autoComplete="email"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                marginTop: 7,
                padding: 13,
                border: '1px solid #dbe3ed',
                borderRadius: 9,
                outlineColor: '#2563eb'
              }}
            />
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={mutedText}>Пароль</label>
            <div style={{ position: 'relative', marginTop: 7 }}>
              <Lock size={18} style={{
                position: 'absolute',
                left: 13,
                top: 13,
                color: '#94a3b8'
              }} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Введіть пароль"
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleAuth()
                }}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '13px 43px 13px 42px',
                  border: '1px solid #dbe3ed',
                  borderRadius: 9,
                  outlineColor: '#2563eb'
                }}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 10,
                  top: 9,
                  padding: 5,
                  border: 0,
                  background: 'transparent',
                  color: '#64748b',
                  cursor: 'pointer'
                }}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {authError && (
            <div style={{
              padding: 12,
              borderRadius: 8,
              background: '#fef2f2',
              color: '#b91c1c',
              fontSize: 13,
              marginBottom: 14
            }}>
              <AlertCircle size={15} style={{ verticalAlign: 'middle' }} /> {authError}
            </div>
          )}

          {authMessage && (
            <div style={{
              padding: 12,
              borderRadius: 8,
              background: '#eff6ff',
              color: '#1d4ed8',
              fontSize: 13,
              marginBottom: 14
            }}>
              {authMessage}
            </div>
          )}

          <button
            onClick={handleAuth}
            disabled={authSubmitting}
            style={{
              width: '100%',
              padding: 14,
              background: authSubmitting ? '#94a3b8' : '#123e69',
              color: '#fff',
              border: 0,
              borderRadius: 9,
              fontWeight: 700,
              cursor: authSubmitting ? 'wait' : 'pointer',
              fontSize: 15
            }}
          >
            {authSubmitting
              ? 'Зачекайте...'
              : authMode === 'login'
                ? 'Увійти в платформу'
                : 'Створити акаунт'}
          </button>

          <p style={{
            textAlign: 'center',
            fontSize: 11,
            color: '#94a3b8',
            marginTop: 24
          }}>
            © 2026 NORDWAY LOGISTICS. All rights reserved.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      background: '#f4f7fb',
      fontFamily: 'Inter,Arial,sans-serif',
      color: '#172b45'
    }}>
      {mobileMenu && (
        <div
          onClick={() => setMobileMenu(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,.45)',
            zIndex: 19
          }}
        />
      )}

      <aside style={{
        position: 'fixed',
        zIndex: 20,
        top: 0,
        bottom: 0,
        left: 0,
        width: 255,
        background: '#0c2340',
        color: '#fff',
        padding: '22px 14px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        transform: mobileMenu ? 'translateX(0)' : undefined,
        transition: 'transform .25s ease'
      }} className="nw-sidebar">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 11,
          padding: '4px 10px 26px'
        }}>
          <div style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            background: '#2563eb',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Truck size={24} />
          </div>
          <div>
            <div style={{
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: .5
            }}>
              NORDWAY
            </div>
            <div style={{
              fontSize: 10,
              color: '#9db2cc',
              letterSpacing: 1.5
            }}>
              LOGISTICS 2.0
            </div>
          </div>
          <button
            onClick={() => setMobileMenu(false)}
            className="nw-mobile-close"
            style={{
              marginLeft: 'auto',
              color: '#fff',
              background: 'transparent',
              border: 0
            }}
          >
            <X size={21} />
          </button>
        </div>

        <div style={{
          padding: '0 10px 10px',
          color: '#7892b0',
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: 1.5
        }}>
          ГОЛОВНЕ МЕНЮ
        </div>

        <nav style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 5
        }}>
          {navigation.map(item => {
            const Icon = item.icon
            const active = activePage === item.id

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id)
                  setMobileMenu(false)
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  width: '100%',
                  padding: '12px 13px',
                  border: 0,
                  borderRadius: 9,
                  background: active ? '#24558b' : 'transparent',
                  color: active ? '#fff' : '#b6c6d9',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: 13,
                  fontWeight: active ? 700 : 500
                }}
              >
                <Icon size={18} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {active && <ChevronRight size={16} />}
              </button>
            )
          })}
        </nav>

        <div style={{
          marginTop: 'auto',
          padding: 13,
          background: '#173655',
          borderRadius: 12
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 9,
            marginBottom: 12
          }}>
            <div style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <User size={18} />
            </div>
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontSize: 12,
                fontWeight: 700,
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}>
                {user?.user_metadata?.full_name || 'Користувач'}
              </div>
              <div style={{
                fontSize: 10,
                color: '#a9bdd3'
              }}>
                Особистий кабінет
              </div>
            </div>
          </div>

          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              background: 'transparent',
              border: 0,
              color: '#d0ddec',
              fontSize: 12,
              cursor: 'pointer'
            }}
          >
            <LogOut size={15} /> Вийти з акаунта
          </button>
        </div>
      </aside>

      <main className="nw-main" style={{
        flex: 1,
        minWidth: 0,
        marginLeft: 255
      }}>
        <header style={{
          height: 72,
          background: '#fff',
          borderBottom: '1px solid #e8edf3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 28px',
          position: 'sticky',
          top: 0,
          zIndex: 10
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 13
          }}>
            <button
              onClick={() => setMobileMenu(true)}
              className="nw-menu-button"
              style={{
                background: 'transparent',
                border: 0,
                color: '#123e69',
                cursor: 'pointer'
              }}
            >
              <Menu size={23} />
            </button>
            <div>
              <h2 style={{
                margin: 0,
                fontSize: 19,
                color: '#17365d'
              }}>
                {pageTitle}
              </h2>
              <div style={{
                color: '#94a3b8',
                fontSize: 11,
                marginTop: 3
              }}>
                NORDWAY LOGISTICS / Workspace
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 17
          }}>
            <span style={{
              fontSize: 11,
              color: saving ? '#d97706' : '#16a34a'
            }}>
              {saving ? 'Збереження...' : '● Дані синхронізовано'}
            </span>
            <button
              onClick={() => setNotificationOpen(!notificationOpen)}
              style={{
                position: 'relative',
                border: 0,
                background: '#f1f5f9',
                color: '#475569',
                borderRadius: 10,
                width: 39,
                height: 39,
                cursor: 'pointer'
              }}
            >
              <Bell size={18} />
              {activeLoads.length > 0 && (
                <span style={{
                  position: 'absolute',
                  top: 5,
                  right: 5,
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: '#ef4444'
                }} />
              )}
            </button>
          </div>
        </header>

        {notificationOpen && (
          <div style={{
            position: 'absolute',
            right: 25,
            top: 65,
            width: 270,
            background: '#fff',
            border: '1px solid #e2e8f0',
            borderRadius: 12,
            padding: 16,
            zIndex: 30,
            boxShadow: '0 10px 35px rgba(0,0,0,.12)'
          }}>
            <b style={{ fontSize: 14 }}>Сповіщення</b>
            <p style={{ fontSize: 12, color: '#64748b' }}>
              Активних перевезень: {activeLoads.length}
            </p>
            <p style={{ fontSize: 12, color: '#64748b' }}>
              Очікують обробки: {availableLoads.length}
            </p>
            <button
              onClick={() => setNotificationOpen(false)}
              style={{
                border: 0,
                background: '#eff6ff',
                color: '#2563eb',
                padding: '8px 12px',
                borderRadius: 7,
                cursor: 'pointer'
              }}
            >
              Закрити
            </button>
          </div>
        )}

        <div style={{ padding: 28 }}>
          {activePage === 'dashboard' && (
            <>
              <div style={{
                marginBottom: 25,
                background: 'linear-gradient(110deg,#12365c,#2563a0)',
                color: '#fff',
                padding: 26,
                borderRadius: 17,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 15,
                flexWrap: 'wrap'
              }}>
                <div>
                  <div style={{
                    fontSize: 12,
                    color: '#c5d9f0',
                    marginBottom: 8
                  }}>
                    ВАША РОБОЧА ПАНЕЛЬ
                  </div>
                  <h1 style={{
                    fontSize: 24,
                    margin: '0 0 8px'
                  }}>
                    Вітаємо, {user?.user_metadata?.full_name || 'логіст'}!
                  </h1>
                  <p style={{
                    color: '#d5e4f5',
                    fontSize: 13,
                    margin: 0
                  }}>
                    Керуйте перевезеннями та розвивайте свої навички.
                  </p>
                </div>
                <button
                  onClick={() => setActivePage('loads')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 9,
                    padding: '12px 17px',
                    border: 0,
                    borderRadius: 9,
                    background: '#fff',
                    color: '#123e69',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Знайти вантаж <ArrowUpRight size={17} />
                </button>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))',
                gap: 15,
                marginBottom: 25
              }}>
                {[
                  {
                    title: 'Активні перевезення',
                    value: activeLoads.length,
                    icon: Truck,
                    color: '#2563eb',
                    bg: '#eff6ff'
                  },
                  {
                    title: 'Доступні вантажі',
                    value: availableLoads.length,
                    icon: Package,
                    color: '#0891b2',
                    bg: '#ecfeff'
                  },
                  {
                    title: 'Відхилені заявки',
                    value: declined.length,
                    icon: Ban,
                    color: '#dc2626',
                    bg: '#fef2f2'
                  },
                  {
                    title: 'Доставлено',
                    value: activeLoads.filter(
                      load => statuses[load.id] === 'Доставлено'
                    ).length,
                    icon: CheckCircle,
                    color: '#16a34a',
                    bg: '#f0fdf4'
                  }
                ].map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div key={index} style={cardStyle}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span style={{ color: '#64748b', fontSize: 12 }}>
                          {stat.title}
                        </span>
                        <div style={{
                          width: 38,
                          height: 38,
                          borderRadius: 10,
                          background: stat.bg,
                          color: stat.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <Icon size={19} />
                        </div>
                      </div>
                      <div style={{
                        fontSize: 29,
                        fontWeight: 800,
                        marginTop: 13,
                        color: '#17365d'
                      }}>
                        {stat.value}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))',
                gap: 17
              }}>
                <div style={cardStyle}>
                  <h3 style={{ margin: '0 0 18px', fontSize: 15 }}>
                    Швидкі дії
                  </h3>
                  {[
                    { label: 'Переглянути ринок вантажів', page: 'loads', icon: Package },
                    { label: 'Мої перевезення', page: 'transports', icon: Truck },
                    { label: 'Навчальні матеріали', page: 'training', icon: BookOpen },
                    { label: 'Фінансова статистика', page: 'finance', icon: Wallet }
                  ].map(action => {
                    const Icon = action.icon
                    return (
                      <button
                        key={action.page}
                        onClick={() => setActivePage(action.page)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 11,
                          width: '100%',
                          padding: 12,
                          marginBottom: 7,
                          border: '1px solid #edf1f5',
                          borderRadius: 9,
                          background: '#fff',
                          color: '#334155',
                          textAlign: 'left',
                          cursor: 'pointer'
                        }}
                      >
                        <Icon size={18} color="#2563eb" />
                        <span style={{ flex: 1, fontSize: 12 }}>
                          {action.label}
                        </span>
                        <ChevronRight size={16} color="#94a3b8" />
                      </button>
                    )
                  })}
                </div>

                <div style={cardStyle}>
                  <h3 style={{ margin: '0 0 18px', fontSize: 15 }}>
                    Остання активність
                  </h3>
                  {activeLoads.length === 0 ? (
                    <div style={{
                      textAlign: 'center',
                      padding: '24px 10px',
                      color: '#94a3b8'
                    }}>
                      <Package size={32} />
                      <p style={{ fontSize: 12 }}>
                        Ви ще не прийняли жодного вантажу.
                      </p>
                    </div>
                  ) : (
                    activeLoads.slice(0, 4).map(load => (
                      <div key={load.id} style={{
                        padding: '12px 0',
                        borderBottom: '1px solid #edf1f5'
                      }}>
                        <b style={{ fontSize: 12 }}>{load.id}</b>
                        <div style={{
                          fontSize: 12,
                          color: '#64748b',
                          marginTop: 5
                        }}>
                          {load.from} → {load.to}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}

          {activePage === 'loads' && (
            <>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 15,
                marginBottom: 20
              }}>
                <div>
                  <h2 style={{ fontSize: 20, margin: '0 0 6px' }}>
                    Ринок вантажів
                  </h2>
                  <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>
                    Доступні пропозиції для логістів
                  </p>
                </div>
                <div style={{
                  display: 'flex',
                  gap: 7,
                  background: '#e9eef5',
                  padding: 4,
                  borderRadius: 9
                }}>
                  <button
                    onClick={() => setActiveMarket('Europe')}
                    style={{
                      padding: '9px 14px',
                      border: 0,
                      borderRadius: 7,
                      background: activeMarket === 'Europe' ? '#fff' : 'transparent',
                      color: '#123e69',
                      cursor: 'pointer'
                    }}
                  >
                    Європа
                  </button>
                  <button
                    onClick={() => setActiveMarket('USA')}
                    style={{
                      padding: '9px 14px',
                      border: 0,
                      borderRadius: 7,
                      background: activeMarket === 'USA' ? '#fff' : 'transparent',
                      color: '#123e69',
                      cursor: 'pointer'
                    }}
                  >
                    США
                  </button>
                </div>
              </div>

              <div style={{
                ...cardStyle,
                marginBottom: 18,
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}>
                <Search size={19} color="#94a3b8" />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Пошук за містом, компанією або номером..."
                  style={{
                    flex: 1,
                    minWidth: 0,
                    border: 0,
                    outline: 0,
                    fontSize: 13
                  }}
                />
                <span style={{ color: '#94a3b8', fontSize: 11 }}>
                  {filteredLoads.length} результатів
                </span>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))',
                gap: 16
              }}>
                {filteredLoads.map(load => {
                  const isAccepted = accepted.includes(load.id)
                  const isDeclined = declined.includes(load.id)

                  return (
                    <div key={load.id} style={{
                      ...cardStyle,
                      border: isAccepted
                        ? '1px solid #86efac'
                        : isDeclined
                          ? '1px solid #fecaca'
                          : '1px solid #e8edf3'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 16
                      }}>
                        <b style={{ fontSize: 11 }}>{load.id}</b>
                        <span style={{
                          fontSize: 10,
                          padding: '5px 9px',
                          borderRadius: 20,
                          background: isAccepted ? '#dcfce7' : isDeclined ? '#fee2e2' : '#eff6ff',
                          color: isAccepted ? '#15803d' : isDeclined ? '#b91c1c' : '#2563eb'
                        }}>
                          {isAccepted ? 'Прийнято' : isDeclined ? 'Відхилено' : 'Доступний'}
                        </span>
                      </div>

                      <div style={{ fontSize: 12, color: '#64748b' }}>
                        {load.company}
                      </div>

                      <h3 style={{
                        fontSize: 15,
                        color: '#17365d',
                        margin: '10px 0'
                      }}>
                        {load.from}
                        <div style={{ color: '#2563eb', margin: '8px 0' }}>
                          ↓
                        </div>
                        {load.to}
                      </h3>

                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: 10,
                        padding: '13px 0',
                        borderTop: '1px solid #edf1f5',
                        borderBottom: '1px solid #edf1f5'
                      }}>
                        <div>
                          <div style={mutedText}>Відстань</div>
                          <b style={{ fontSize: 12 }}>{load.distance}</b>
                        </div>
                        <div>
                          <div style={mutedText}>Вага</div>
                          <b style={{ fontSize: 12 }}>{load.weight}</b>
                        </div>
                        <div>
                          <div style={mutedText}>Тип вантажу</div>
                          <b style={{ fontSize: 12 }}>{load.type}</b>
                        </div>
                        <div>
                          <div style={mutedText}>Дата</div>
                          <b style={{ fontSize: 12 }}>{load.date}</b>
                        </div>
                      </div>

                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 15
                      }}>
                        <div>
                          <div style={mutedText}>Оплата</div>
                          <div style={{
                            fontSize: 19,
                            fontWeight: 800,
                            color: '#15803d'
                          }}>
                            {formatMoney(load.price, load.currency)}
                          </div>
                        </div>
                        <button
                          onClick={() => openLoad(load)}
                          style={{
                            background: '#123e69',
                            color: '#fff',
                            border: 0,
                            borderRadius: 8,
                            padding: '10px 14px',
                            cursor: 'pointer'
                          }}
                        >
                          Детальніше
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {filteredLoads.length === 0 && (
                <div style={{
                  ...cardStyle,
                  textAlign: 'center',
                  padding: 35
                }}>
                  Вантажів не знайдено.
                </div>
              )}
            </>
          )}
          
          {activePage === 'transports' && (
            <>
              <h2 style={{ fontSize: 20 }}>Мої перевезення</h2>
              <p style={mutedText}>
                Керуйте прийнятими замовленнями та змінюйте їхні статуси.
              </p>

              {activeLoads.length === 0 ? (
                <div style={{ ...cardStyle, textAlign: 'center', padding: 40 }}>
                  <Truck size={35} color="#94a3b8" />
                  <h3>Поки немає перевезень</h3>
                  <p style={mutedText}>Знайдіть вантаж на ринку.</p>
                  <button
                    onClick={() => setActivePage('loads')}
                    style={{
                      background: '#123e69',
                      color: '#fff',
                      padding: 12,
                      border: 0,
                      borderRadius: 8,
                      cursor: 'pointer'
                    }}
                  >
                    Перейти до вантажів
                  </button>
                </div>
              ) : activeLoads.map(load => (
                <div key={load.id} style={{
                  ...cardStyle,
                  marginBottom: 14
                }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 12
                  }}>
                    <div>
                      <b>{load.id}</b>
                      <p style={{ fontSize: 13 }}>
                        {load.from} → {load.to}
                      </p>
                      <span style={mutedText}>{load.company}</span>
                    </div>
                    <b style={{ color: '#15803d' }}>
                      {formatMoney(load.price, load.currency)}
                    </b>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    flexWrap: 'wrap',
                    marginTop: 18
                  }}>
                    <span style={mutedText}>Статус:</span>
                    <select
                      value={statuses[load.id] || 'Очікує'}
                      onChange={e =>
                        updateStatus(load.id, e.target.value as Status)
                      }
                      style={{
                        padding: 10,
                        borderRadius: 8,
                        border: '1px solid #dbe3ed',
                        color: getStatusColor(statuses[load.id] || 'Очікує')
                      }}
                    >
                      <option value="Очікує">Очікує</option>
                      <option value="Завантажено">Завантажено</option>
                      <option value="В дорозі">В дорозі</option>
                      <option value="Доставлено">Доставлено</option>
                    </select>
                    <button
                      onClick={() => openLoad(load)}
                      style={{
                        padding: 10,
                        border: '1px solid #dbe3ed',
                        background: '#fff',
                        borderRadius: 8,
                        cursor: 'pointer'
                      }}
                    >
                      Деталі
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}

          {activePage === 'routes' && (
            <>
              <h2>Маршрути</h2>
              <div style={{
                ...cardStyle,
                marginTop: 18
              }}>
                <Map size={35} color="#2563eb" />
                <h3>Ваші логістичні маршрути</h3>
                {activeLoads.length === 0 ? (
                  <p style={mutedText}>Маршрути з'являться після прийняття вантажів.</p>
                ) : activeLoads.map(load => (
                  <div key={load.id} style={{
                    padding: 15,
                    marginTop: 10,
                    background: '#f8fafc',
                    borderRadius: 9
                  }}>
                    <b>{load.id}</b>
                    <p style={{ fontSize: 13 }}>
                      <MapPin size={14} /> {load.from} → {load.to}
                    </p>
                    <span style={mutedText}>
                      {load.distance} · {load.country}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activePage === 'finance' && (
            <>
              <h2>Фінанси</h2>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))',
                gap: 15,
                marginTop: 20
              }}>
                <div style={cardStyle}>
                  <CircleDollarSign color="#16a34a" size={25} />
                  <p style={mutedText}>Загальна вартість замовлень</p>
                  <h2>
                    {formatMoney(
                      activeLoads.reduce((sum, load) => sum + load.price, 0),
                      'EUR*'
                    )}
                  </h2>
                  <small style={mutedText}>
                    Суми в різних валютах не конвертовані.
                  </small>
                </div>
                <div style={cardStyle}>
                  <CheckCircle color="#2563eb" size={25} />
                  <p style={mutedText}>Доставлено замовлень</p>
                  <h2>
                    {activeLoads.filter(
                      load => statuses[load.id] === 'Доставлено'
                    ).length}
                  </h2>
                </div>
              </div>

              <div style={{ ...cardStyle, marginTop: 18 }}>
                <h3>Фінансова історія</h3>
                {activeLoads.length === 0 ? (
                  <p style={mutedText}>Даних поки немає.</p>
                ) : activeLoads.map(load => (
                  <div key={load.id} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '13px 0',
                    borderBottom: '1px solid #edf1f5'
                  }}>
                    <div>
                      <b style={{ fontSize: 13 }}>{load.id}</b>
                      <div style={mutedText}>{load.from} → {load.to}</div>
                    </div>
                    <b style={{ color: '#15803d' }}>
                      {formatMoney(load.price, load.currency)}
                    </b>
                  </div>
                ))}
              </div>
            </>
          )}

          {activePage === 'training' && (
            <>
              <h2>Навчальний центр</h2>
              <p style={mutedText}>
                Розвивайте професійні навички у міжнародній логістиці.
              </p>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
                gap: 16,
                marginTop: 20
              }}>
                {[
                  {
                    title: 'Основи міжнародної логістики',
                    description: 'Основні процеси, документи та учасники перевезень.',
                    level: 'Початковий',
                    icon: BookOpen
                  },
                  {
                    title: 'Робота з вантажами',
                    description: 'Пошук замовлень, переговори та організація доставки.',
                    level: 'Середній',
                    icon: Package
                  },
                  {
                    title: 'Маршрути Європи',
                    description: 'Міжнародні напрямки та планування перевезень.',
                    level: 'Професійний',
                    icon: Globe
                  },
                  {
                    title: 'Фінанси логістики',
                    description: 'Розрахунок ставок, витрат та прибутковості.',
                    level: 'Середній',
                    icon: Wallet
                  }
                ].map((course, index) => {
                  const Icon = course.icon
                  return (
                    <div key={index} style={cardStyle}>
                      <div style={{
                        width: 43,
                        height: 43,
                        background: '#eff6ff',
                        color: '#2563eb',
                        borderRadius: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <Icon size={22} />
                      </div>
                      <h3 style={{ fontSize: 15 }}>{course.title}</h3>
                      <p style={{
                        color: '#64748b',
                        fontSize: 12,
                        lineHeight: 1.6
                      }}>
                        {course.description}
                      </p>
                      <span style={{
                        color: '#2563eb',
                        fontSize: 11,
                        fontWeight: 700
                      }}>
                        {course.level}
                      </span>
                    </div>
                  )
                })}
              </div>
            </>
          )}

          {activePage === 'messages' && (
            <div style={{
              ...cardStyle,
              textAlign: 'center',
              padding: 45
            }}>
              <Mail size={36} color="#2563eb" />
              <h3>Повідомлення</h3>
              <p style={mutedText}>
                Центр комунікації платформи.
              </p>
              <span style={mutedText}>
                Повідомлень поки немає.
              </span>
            </div>
          )}

          {activePage !== 'dashboard' &&
            activePage !== 'loads' &&
            activePage !== 'transports' &&
            activePage !== 'routes' &&
            activePage !== 'finance' &&
            activePage !== 'training' &&
            activePage !== 'messages' && (
              <div style={cardStyle}>
                <h3>Розділ</h3>
                <p style={mutedText}>Сторінка завантажується.</p>
              </div>
            )}
        </div>

        <footer style={{
          padding: '20px 28px',
          borderTop: '1px solid #e8edf3',
          color: '#94a3b8',
          fontSize: 11,
          background: '#fff'
        }}>
          © 2026 NORDWAY LOGISTICS 2.0
        </footer>
      </main>

      {modalOpen && selectedLoad && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(10,25,45,.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 15
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#fff',
              borderRadius: 17,
              padding: 25,
              width: '100%',
              maxWidth: 480,
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <h2 style={{ fontSize: 19 }}>Деталі вантажу</h2>
              <button
                onClick={() => setModalOpen(false)}
                style={{
                  border: 0,
                  background: '#f1f5f9',
                  borderRadius: 8,
                  padding: 7,
                  cursor: 'pointer'
                }}
              >
                <X size={19} />
              </button>
            </div>

            <div style={{
              background: '#f8fafc',
              borderRadius: 10,
              padding: 16,
              margin: '12px 0'
            }}>
              <b>{selectedLoad.id}</b>
              <p style={{ fontSize: 13 }}>
                {selectedLoad.company}
              </p>
              <h3 style={{ fontSize: 17 }}>
                {selectedLoad.from}
              </h3>
              <div style={{ color: '#2563eb', paddingLeft: 10 }}>
                ↓
              </div>
              <h3 style={{ fontSize: 17 }}>
                {selectedLoad.to}
              </h3>
            </div>

            {[
              ['Вартість', formatMoney(selectedLoad.price, selectedLoad.currency)],
              ['Вага', selectedLoad.weight],
              ['Відстань', selectedLoad.distance],
              ['Тип', selectedLoad.type],
              ['Дата', selectedLoad.date],
              ['Ринок', selectedLoad.country]
            ].map(([label, value]) => (
              <div key={label} style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 10,
                padding: '10px 0',
                borderBottom: '1px solid #edf1f5',
                fontSize: 13
              }}>
                <span style={{ color: '#64748b' }}>{label}</span>
                <b>{value}</b>
              </div>
            ))}

            <div style={{
              display: 'flex',
              gap: 10,
              marginTop: 22
            }}>
              <button
                onClick={() => declineLoad(selectedLoad.id)}
                style={{
                  flex: 1,
                  padding: 12,
                  background: '#fee2e2',
                  color: '#b91c1c',
                  border: 0,
                  borderRadius: 8,
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <X size={15} /> Відхилити
              </button>

              <button
                onClick={() => acceptLoad(selectedLoad.id)}
                style={{
                  flex: 1,
                  padding: 12,
                  background: '#123e69',
                  color: '#fff',
                  border: 0,
                  borderRadius: 8,
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                <Check size={15} /> Прийняти
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )  )
}

export default App
}
