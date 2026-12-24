import { CalendarDays, CalendarRange, LayoutDashboard, UsersRound } from 'lucide-react'

const links = [
  ['Dashboard', LayoutDashboard],
  ['Events', CalendarDays],
  ['Registrations', UsersRound]
]

export default function Navbar({ page }) {
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
  })
  return (
    <header>
      <div className="container header-inner">
        <a className="brand" href="#dashboard">
          <img src="/cap.svg" alt="" width="40" height="40" />
          <span>Campus<span>Hub</span></span>
        </a>
        <nav>
          {links.map(([name, Icon]) => (
            <a key={name} href={'#' + name.toLowerCase()}
              aria-current={page === name.toLowerCase() ? 'page' : undefined}>
              <Icon size={18} />{name}
            </a>
          ))}
        </nav>
        <div className="profile">
          <span className="today"><CalendarRange size={16} />{date}</span>
          <span className="avatar purple" title="Ashish Mani Tripathi">AT</span>
        </div>
      </div>
    </header>
  )
}
