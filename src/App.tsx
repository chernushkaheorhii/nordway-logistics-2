
import { useState } from 'react'
import {
  LayoutDashboard, Truck, Package, Map, Wallet,
  GraduationCap, Mail, Settings, Bell, Menu,
  ArrowUpRight, ChevronRight, TrendingUp, Globe,
  CircleDollarSign
} from 'lucide-react'
import './style.css'

const loads = [
  { id: 'NW-2041', from: 'Варшава 🇵🇱', to: 'Київ 🇺🇦', cargo: 'Побутова техніка', weight: '18 т', price: '€1 850', type: 'Тент' },
  { id: 'NW-2042', from: 'Берлін 🇩🇪', to: 'Львів 🇺🇦', cargo: 'Промислове обладнання', weight: '12 т', price: '€1 420', type: 'Тент' },
  { id: 'NW-2043', from: 'Прага 🇨🇿', to: 'Одеса 🇺🇦', cargo: 'Продукти харчування', weight: '20 т', price: '€2 100', type: 'Рефрижератор' },
]

const menu = [
  { name: 'Панель управління', icon: LayoutDashboard },
  { name: 'Біржа вантажів', icon: Package },
  { name: 'Перевізники', icon: Truck },
  { name: 'GPS та маршрути', icon: Map },
  { name: 'Фінанси', icon: Wallet },
  { name: 'Навчання', icon: GraduationCap },
  { name: 'Пошта', icon: Mail },
]

export default function App() {
  const [active, setActive] = useState('Панель управління')
  const [market, setMarket] = useState('Європа')
  const [mobileMenu, setMobileMenu] = useState(false)

  return (
    <div className="app">
      <aside className={`sidebar ${mobileMenu ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-logo">N</div>
          <div><b>NORDWAY</b><small>LOGISTICS 2.0</small></div>
        </div>
        <div className="menu-label">ГОЛОВНЕ МЕНЮ</div>
        {menu.map(item => {
          const Icon = item.icon
          return (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? 'selected' : ''}`}
              onClick={() => { setActive(item.name); setMobileMenu(false) }}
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
            <div><b>Мій кабінет</b><small>Навчальний режим</small></div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
            <Menu />
          </button>
          <div className="breadcrumb">NORDWAY <span>/</span> {active}</div>
          <button className="notification"><Bell size={19} /><i /></button>
        </header>

        <div className="content">
          <div className="welcome">
            <div>
              <div className="eyebrow">НАВЧАЛЬНИЙ ЦЕНТР · 2.0</div>
              <h1>Керуйте своєю<br /><em>логістикою.</em></h1>
              <p>Навчайтеся приймати рішення, вести переговори та будувати власну транспортну компанію.</p>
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
              <div className="stat-icon blue"><CircleDollarSign /></div>
              <span>БАЛАНС КОМПАНІЇ</span>
              <strong>€25 000</strong>
              <small>Навчальний капітал</small>
            </div>
            <div className="stat">
              <div className="stat-icon green"><TrendingUp /></div>
              <span>ПРИБУТОК</span>
              <strong>€0</strong>
              <small>За поточний період</small>
            </div>
            <div className="stat">
              <div className="stat-icon orange"><Truck /></div>
              <span>АВТОМОБІЛІ</span>
              <strong>0</strong>
              <small>Активних перевезень</small>
            </div>
            <div className="stat">
              <div className="stat-icon purple"><Package /></div>
              <span>УГОДИ</span>
              <strong>0</strong>
              <small>Завершених замовлень</small>
            </div>
          </div>

          <div className="market-header">
            <div>
              <h2>Біржа вантажів</h2>
              <p>Знайдіть замовлення та побудуйте прибутковий маршрут</p>
            </div>
            <div className="market-tabs">
              {['Європа', 'США'].map(m => (
                <button
                  className={market === m ? 'active' : ''}
                  onClick={() => setMarket(m)}
                  key={m}
                >
                  {m === 'США' ? '🇺🇸 ' : '🇪🇺 '}{m}
                </button>
              ))}
            </div>
          </div>

          <div className="loads">
            {loads.map((load, i) => (
              <div className="load-card" key={load.id}>
                <div className="load-top">
                  <span>{market === 'Європа' ? load.id : `US-${3100 + i}`}</span>
                  <span className="available">● Відкритий</span>
                </div>
                <div className="route">
                  <div>
                    <small>ЗВІДКИ</small>
                    <b>{market === 'Європа' ? load.from : ['Chicago 🇺🇸', 'Dallas 🇺🇸', 'New York 🇺🇸'][i]}</b>
                  </div>
                  <ArrowUpRight />
                  <div>
                    <small>КУДИ</small>
                    <b>{market === 'Європа' ? load.to : ['Los Angeles 🇺🇸', 'Houston 🇺🇸', 'Miami 🇺🇸'][i]}</b>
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
                    <strong>{market === 'Європа' ? load.price : ['$2,450', '$1,900', '$2,800'][i]}</strong>
                  </div>
                  <button onClick={() => alert('Це демонстраційна версія. Механіку прийняття вантажів додамо наступним етапом.')}>
                    Детальніше <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bottom-grid">
            <div className="info-card">
              <div className="info-icon"><GraduationCap /></div>
              <div>
                <h3>Академія диспетчера</h3>
                <p>Навчайтеся працювати з клієнтами, перевізниками та документами.</p>
                <button onClick={() => setActive('Навчання')}>
                  Почати навчання <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><Globe /></div>
              <div>
                <h3>Міжнародна логістика</h3>
                <p>Європейський та американський ринки в одній системі.</p>
                <button onClick={() => setActive('GPS та маршрути')}>
                  Переглянути маршрути <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
          <footer>NORDWAY LOGISTICS 2.0 · НАВЧАЛЬНИЙ СИМУЛЯТОР</footer>
        </div>
      </main>
    </div>
  )
}
