
import { useState } from 'react'
import {
  LayoutDashboard, Truck, Package, Map, Wallet,
  GraduationCap, Mail, Settings, Bell, Menu,
  ArrowUpRight, ChevronRight, TrendingUp, Globe,
  CircleDollarSign, X, CheckCircle
} from 'lucide-react'
import './style.css'

type Load = {
  id: string
  from: string
  to: string
  cargo: string
  weight: string
  price: string
  type: string
  distance: string
  deadline: string
  description: string
}

const europeLoads: Load[] = [
  {
    id: 'NW-2041',
    from: 'Варшава 🇵🇱',
    to: 'Київ 🇺🇦',
    cargo: 'Побутова техніка',
    weight: '18 т',
    price: '€1 850',
    type: 'Тент',
    distance: '690 км',
    deadline: '2 дні',
    description: 'Палетований вантаж. Завантаження на складі. Потрібен справний автомобіль.'
  },
  {
    id: 'NW-2042',
    from: 'Берлін 🇩🇪',
    to: 'Львів 🇺🇦',
    cargo: 'Промислове обладнання',
    weight: '12 т',
    price: '€1 420',
    type: 'Тент',
    distance: '780 км',
    deadline: '3 дні',
    description: 'Промислове обладнання на палетах. Потрібне надійне кріплення.'
  },
  {
    id: 'NW-2043',
    from: 'Прага 🇨🇿',
    to: 'Одеса 🇺🇦',
    cargo: 'Продукти харчування',
    weight: '20 т',
    price: '€2 100',
    type: 'Рефрижератор',
    distance: '1 250 км',
    deadline: '3 дні',
    description: 'Продукти з температурним режимом +2…+6°C.'
  },
  {
    id: 'NW-2044',
    from: 'Гамбург 🇩🇪',
    to: 'Рівне 🇺🇦',
    cargo: 'Автозапчастини',
    weight: '8 т',
    price: '€1 300',
    type: 'Тент',
    distance: '1 100 км',
    deadline: '4 дні',
    description: 'Палетований вантаж. Завантаження за попереднім записом.'
  },
  {
    id: 'NW-2045',
    from: 'Мілан 🇮🇹',
    to: 'Львів 🇺🇦',
    cargo: 'Меблі',
    weight: '15 т',
    price: '€1 950',
    type: 'Мега',
    distance: '1 400 км',
    deadline: '4 дні',
    description: 'Меблі в упаковці. Необхідно забезпечити захист від пошкоджень.'
  },
  {
    id: 'NW-2046',
    from: 'Будапешт 🇭🇺',
    to: 'Київ 🇺🇦',
    cargo: 'Одяг та текстиль',
    weight: '10 т',
    price: '€1 500',
    type: 'Тент',
    distance: '900 км',
    deadline: '3 дні',
    description: 'Легкий палетований вантаж. Стандартне завантаження.'
  }
]

const usaLoads: Load[] = [
  {
    id: 'US-3101',
    from: 'Chicago 🇺🇸',
    to: 'Los Angeles 🇺🇸',
    cargo: 'Electronics',
    weight: '18 т',
    price: '$2,450',
    type: 'Dry Van',
    distance: '2,800 км',
    deadline: '3 дні',
    description: 'Electronics on pallets. Secure transportation required.'
  },
  {
    id: 'US-3102',
    from: 'Dallas 🇺🇸',
    to: 'Houston 🇺🇸',
    cargo: 'Food products',
    weight: '16 т',
    price: '$1,900',
    type: 'Reefer',
    distance: '385 км',
    deadline: '1 день',
    description: 'Temperature-controlled freight. Keep +4°C.'
  },
  {
    id: 'US-3103',
    from: 'New York 🇺🇸',
    to: 'Miami 🇺🇸',
    cargo: 'Furniture',
    weight: '20 т',
    price: '$2,800',
    type: 'Dry Van',
    distance: '2,050 км',
    deadline: '3 дні',
    description: 'Furniture packed on pallets. Handle with care.'
  },
  {
    id: 'US-3104',
    from: 'Atlanta 🇺🇸',
    to: 'Orlando 🇺🇸',
    cargo: 'Clothing',
    weight: '12 т',
    price: '$1,250',
    type: 'Dry Van',
    distance: '705 км',
    deadline: '2 дні',
    description: 'Retail clothing shipment. Standard delivery.'
  },
  {
    id: 'US-3105',
    from: 'Phoenix 🇺🇸',
    to: 'Denver 🇺🇸',
    cargo: 'Construction materials',
    weight: '22 т',
    price: '$2,100',
    type: 'Flatbed',
    distance: '950 км',
    deadline: '2 дні',
    description: 'Construction materials. Proper load securing required.'
  },
  {
    id: 'US-3106',
    from: 'Seattle 🇺🇸',
    to: 'Portland 🇺🇸',
    cargo: 'Paper products',
    weight: '14 т',
    price: '$1,100',
    type: 'Dry Van',
    distance: '280 км',
    deadline: '1 день',
    description: 'Paper products on pallets. Standard delivery.'
  }
]

const menu = [
  { name: 'Панель управління', icon: LayoutDashboard },
  { name: 'Біржа вантажів', icon: Package },
  { name: 'Перевізники', icon: Truck },
  { name: 'Активні перевезення', icon: Truck },
  { name: 'GPS та маршрути', icon: Map },
  { name: 'Фінанси', icon: Wallet },
  { name: 'Навчання', icon: GraduationCap },
  { name: 'Пошта', icon: Mail }
]

export default function App() {
  const [active, setActive] = useState('Панель управління')
  const [market, setMarket] = useState('Європа')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [selectedLoad, setSelectedLoad] = useState<Load | null>(null)
  const [accepted, setAccepted] = useState<string[]>([])
  const [declined, setDeclined] = useState<string[]>([])

  const allLoads = [...europeLoads, ...usaLoads]
  const loads = market === 'Європа' ? europeLoads : usaLoads

  const activeLoads = allLoads.filter(load =>
    accepted.includes(load.id)
  )

  function acceptLoad(load: Load) {
    if (!accepted.includes(load.id)) {
      setAccepted(previous => [...previous, load.id])
    }
    setSelectedLoad(null)
    alert(`Замовлення ${load.id} прийнято! Воно додане до активних перевезень.`)
  }

  function declineLoad(load: Load) {
    setDeclined(previous => [...previous, load.id])
    setSelectedLoad(null)
  }

  return (
    <div className="app">
      <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-logo">N</div>
          <div>
            <b>NORDWAY</b>
            <small>LOGISTICS 2.0</small>
          </div>
        </div>

        <div className="menu-label">ГОЛОВНЕ МЕНЮ</div>

        {menu.map(item => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? 'selected' : ''}`}
              onClick={() => {
                setActive(item.name)
                setMobileMenu(false)
                setSelectedLoad(null)
              }}
            >
              <Icon size={19} />
              <span>{item.name}</span>
              {active === item.name && <ChevronRight size={16} />}
            </button>
          )
        })}

        <div className="sidebar-bottom">
          <Settings size={18} /> Налаштування

          <div className="profile">
            <div className="avatar">N</div>
            <div>
              <b>Мій кабінет</b>
              <small>Навчальний режим</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            NORDWAY <span>/</span> {active}
          </div>

          <button className="notification">
            <Bell size={19} />
            <i />
          </button>
        </header>

        <div className="content">
          {active === 'Панель управління' && (
            <>
              <div className="welcome">
                <div>
                  <div className="eyebrow">НАВЧАЛЬНИЙ ЦЕНТР · 2.0</div>
                  <h1>Керуйте своєю<br /><em>логістикою.</em></h1>
                  <p>
                    Навчайтеся приймати рішення, вести переговори
                    та будувати власну транспортну компанію.
                  </p>
                </div>

                <div className="hero-art">
                  <Truck size={100} strokeWidth={1} />
                  <div className="road-line" />
                </div>
              </div>

              <div className="section-heading">
                <div>
                  <h2>Панель управління</h2>
                  <p>Ваші показники та активність компанії</p>
                </div>
                <span className="demo-tag">● ДЕМО РЕЖИМ</span>
              </div>

              <div className="stats">
                <div className="stat">
                  <div className="stat-icon blue">
                    <CircleDollarSign />
                  </div>
                  <span>БАЛАНС КОМПАНІЇ</span>
                  <strong>€25 000</strong>
                  <small>Навчальний капітал</small>
                </div>

                <div className="stat">
                  <div className="stat-icon green">
                    <TrendingUp />
                  </div>
                  <span>ПРИБУТОК</span>
                  <strong>€0</strong>
                  <small>За поточний період</small>
                </div>

                <div className="stat">
                  <div className="stat-icon orange">
                    <Truck />
                  </div>
                  <span>АКТИВНІ ПЕРЕВЕЗЕННЯ</span>
                  <strong>{accepted.length}</strong>
                  <small>Прийнятих замовлень</small>
                </div>

                <div className="stat">
                  <div className="stat-icon purple">
                    <Package />
                  </div>
                  <span>УГОДИ</span>
                  <strong>{accepted.length}</strong>
                  <small>Прийнятих замовлень</small>
                </div>
              </div>

              <div className="bottom-grid">
                <div className="info-card">
                  <div className="info-icon">
                    <GraduationCap />
                  </div>
                  <div>
                    <h3>Академія диспетчера</h3>
                    <p>
                      Навчайтеся працювати з клієнтами,
                      перевізниками та документами.
                    </p>
                    <button onClick={() => setActive('Навчання')}>
                      Почати навчання <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-icon">
                    <Globe />
                  </div>
                  <div>
                    <h3>Міжнародна логістика</h3>
                    <p>
                      Європейський та американський ринки
                      в одній системі.
                    </p>
                    <button onClick={() => setActive('Біржа вантажів')}>
                      Переглянути вантажі <ArrowUpRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}

          {active === 'Біржа вантажів' && (
            <>
              <div className="market-header">
                <div>
                  <h2>Біржа вантажів</h2>
                  <p>
                    Знайдіть замовлення та побудуйте прибутковий маршрут
                  </p>
                </div>

                <div className="market-tabs">
                  {['Європа', 'США'].map(m => (
                    <button
                      className={market === m ? 'active' : ''}
                      onClick={() => setMarket(m)}
                      key={m}
                    >
                      {m === 'США' ? '🇺🇸 ' : '🇪🇺 '}
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div className="loads">
                {loads
                  .filter(load => !declined.includes(load.id))
                  .map(load => (
                    <div className="load-card" key={load.id}>
                      <div className="load-top">
                        <span>{load.id}</span>
                        <span className="available">
                          ● {accepted.includes(load.id) ? 'Прийнятий' : 'Відкритий'}
                        </span>
                      </div>

                      <div className="route">
                        <div>
                          <small>ЗВІДКИ</small>
                          <b>{load.from}</b>
                        </div>
                        <ArrowUpRight />
                        <div>
                          <small>КУДИ</small>
                          <b>{load.to}</b>
                        </div>
                      </div>

                      <div className="load-details">
                        <span>{load.cargo}</span>
                        <span>{load.weight}</span>
                        <span>{load.type}</span>
                      </div>

                      <div className="load-bottom">
                        <div>
                          <small>СТАВКА</small>
                          <strong>{load.price}</strong>
                        </div>
                        <button onClick={() => setSelectedLoad(load)}>
                          Детальніше <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </>
          )}

          {active === 'Активні перевезення' && (
            <>
              <div className="market-header">
                <div>
                  <h2>Активні перевезення</h2>
                  <p>
                    Ваші прийняті замовлення та поточні рейси
                  </p>
                </div>
                <span className="demo-tag">
                  ● {activeLoads.length} АКТИВНИХ
                </span>
              </div>

              {activeLoads.length === 0 ? (
                <div className="load-card">
                  <h3>Поки немає активних перевезень</h3>
                  <p>
                    Перейдіть на біржу вантажів і прийміть
                    своє перше замовлення.
                  </p>
                  <button onClick={() => setActive('Біржа вантажів')}>
                    Відкрити біржу <ChevronRight size={16} />
                  </button>
                </div>
              ) : (
                <div className="loads">
                  {activeLoads.map(load => (
                    <div className="load-card" key={load.id}>
                      <div className="load-top">
                        <span>{load.id}</span>
                        <span className="available">● Прийнятий</span>
                      </div>

                      <div className="route">
                        <div>
                          <small>ЗВІДКИ</small>
                          <b>{load.from}</b>
                        </div>
                        <ArrowUpRight />
                        <div>
                          <small>КУДИ</small>
                          <b>{load.to}</b>
                        </div>
                      </div>

                      <div className="load-details">
                        <span>{load.cargo}</span>
                        <span>{load.weight}</span>
                        <span>{load.type}</span>
                      </div>

                      <div className="load-bottom">
                        <div>
                          <small>СТАВКА</small>
                          <strong>{load.price}</strong>
                        </div>
                        <button onClick={() => setSelectedLoad(load)}>
                          Деталі рейсу <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {active !== 'Панель управління' &&
            active !== 'Біржа вантажів' &&
            active !== 'Активні перевезення' && (
              <div className="load-card">
                <h2>{active}</h2>
                <p>
                  Цей модуль готується до розробки.
                  Наступними етапами додамо повноцінні функції.
                </p>
                <button onClick={() => setActive('Панель управління')}>
                  На головну <ChevronRight size={16} />
                </button>
              </div>
            )}

          {selectedLoad && (
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1000,
                background: 'rgba(0,0,0,0.65)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px'
              }}
            >
              <div
                style={{
                  background: '#fff',
                  color: '#172033',
                  width: '100%',
                  maxWidth: '480px',
                  borderRadius: '16px',
                  padding: '22px',
                  maxHeight: '90vh',
                  overflowY: 'auto'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '16px'
                  }}
                >
                  <div>
                    <small>ЗАМОВЛЕННЯ</small>
                    <h2 style={{ margin: '5px 0' }}>
                      {selectedLoad.id}
                    </h2>
                  </div>
                  <button onClick={() => setSelectedLoad(null)}>
                    <X />
                  </button>
                </div>

                <h3 style={{ marginBottom: '12px' }}>
                  {selectedLoad.from} → {selectedLoad.to}
                </h3>

                <p><b>Вантаж:</b> {selectedLoad.cargo}</p>
                <p><b>Вага:</b> {selectedLoad.weight}</p>
                <p><b>Тип автомобіля:</b> {selectedLoad.type}</p>
                <p><b>Відстань:</b> {selectedLoad.distance}</p>
                <p><b>Термін доставки:</b> {selectedLoad.deadline}</p>
                <p><b>Ставка клієнта:</b> {selectedLoad.price}</p>

                <div
                  style={{
                    background: '#eef4fb',
                    padding: '13px',
                    borderRadius: '10px',
                    margin: '16px 0'
                  }}
                >
                  <b>Інформація про замовлення</b>
                  <p style={{ marginBottom: 0 }}>
                    {selectedLoad.description}
                  </p>
                </div>

                {accepted.includes(selectedLoad.id) ? (
                  <div style={{ color: '#16834a' }}>
                    <CheckCircle size={18} />
                    <p>
                      Це замовлення вже прийнято та знаходиться
                      в активних перевезеннях.
                    </p>
                  </div>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      gap: '10px',
                      flexWrap: 'wrap'
                    }}
                  >
                    <button
                      onClick={() => acceptLoad(selectedLoad)}
                      style={{
                        flex: 1,
                        padding: '13px',
                        background: '#16834a',
                        color: 'white',
                        border: 0,
                        borderRadius: '9px',
                        fontWeight: 700
                      }}
                    >
                      <CheckCircle size={16} /> Прийняти
                    </button>

                    <button
                      onClick={() => declineLoad(selectedLoad)}
                      style={{
                        flex: 1,
                        padding: '13px',
                        background: '#edf0f4',
                        color: '#263247',
                        border: 0,
                        borderRadius: '9px',
                        fontWeight: 700
                      }}
                    >
                      Відхилити
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
