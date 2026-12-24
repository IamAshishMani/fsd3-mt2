import { ArrowRight, CalendarDays, Plus, Ticket, UserRoundPlus, UsersRound } from 'lucide-react'
import EventList, { seatsLeft } from '../components/EventList'
import { StudentAvatar } from './Registrations'

function Section({ title, href, children }) {
  return (
    <section className="panel list-panel">
      <div className="between">
        <h2>{title}</h2>
        <a href={href}>View all <ArrowRight size={16} /></a>
      </div>
      {children}
    </section>
  )
}

export default function Dashboard({ events, registrations, open }) {
  const now = new Date()
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  const upcoming = events.filter(event => Date.parse(event.eventDate) >= today)
  const available = upcoming.reduce((total, event) => total + seatsLeft(event), 0)
  const stats = [
    ['Total events', events.length, CalendarDays, 'purple'],
    ['Total registrations', registrations.length, UsersRound, 'green'],
    ['Available seats', available, Ticket, 'peach']
  ]

  return <>
    <section className="hero">
      <h1>Welcome back, Ashish!</h1>
      <p>Here’s what’s happening on campus.</p>
      <div className="actions">
        <button className="primary" onClick={() => open('add')}><Plus />Add event</button>
        <button className="secondary" onClick={() => open('register')}><UserRoundPlus />Register student</button>
      </div>
    </section>
    <section className="stats" aria-label="Campus totals">
      {stats.map(([label, value, Icon, color]) => (
        <div className="panel stat" key={label}>
          <div className={'stat-icon ' + color}><Icon size={26} /></div>
          <div>{label}<strong>{value.toLocaleString()}</strong></div>
        </div>
      ))}
    </section>
    <div className="lists">
      <Section title="Upcoming events" href="#events">
        {upcoming.length ? <EventList events={upcoming.slice(0, 4)} compact open={open} /> :
          <div className="empty"><CalendarDays />No upcoming events
            <button className="text-button" onClick={() => open('add')}>Add an event</button>
          </div>}
      </Section>
      <Section title="Recent registrations" href="#registrations">
        {registrations.length ? registrations.slice(0, 4).map(student => (
          <div key={student._id} className="list-row">
            <StudentAvatar name={student.studentName} />
            <div className="row-text">
              <strong>{student.studentName}</strong>
              <span className="muted">{student.eventId?.title}</span>
            </div>
            <time dateTime={student.createdAt}>{new Date(student.createdAt).toLocaleDateString('en-GB',
              { day: 'numeric', month: 'short' })}</time>
          </div>
        )) : <div className="empty"><UsersRound />No registrations yet
          <button className="text-button" onClick={() => open('register')}>Register a student</button>
        </div>}
      </Section>
    </div>
  </>
}
