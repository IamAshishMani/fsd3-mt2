import { ChevronRight, MapPin, Trash2, UserRoundPlus, UsersRound } from 'lucide-react'

// Dates are stored as midnight UTC. Keep the calendar day the student selected.
export function formatDate(value, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return new Date(value).toLocaleDateString('en-GB', { ...options, timeZone: 'UTC' })
}

export const seatsLeft = event => event.maxParticipants - event.registeredCount

export function DateTile({ date }) {
  return <time className="date-tile" dateTime={date}>
    <span>{formatDate(date, { month: 'short' })}</span>
    {formatDate(date, { day: '2-digit' })}
  </time>
}

export function EventDetails({ event, open }) {
  const { title, description, category, venue, eventDate, registeredCount, maxParticipants } = event
  return (
    <div className="event-details">
      <div className="between">
        <span className={'tag ' + category}>{category}</span>
        <button className="icon-button delete" aria-label={'Delete ' + title} onClick={() => open('delete', event)}>
          <Trash2 size={18} />
        </button>
      </div>
      <h3>{title}</h3>
      <div className="muted"><MapPin />{venue} · {formatDate(eventDate)}</div>
      <p>{description}</p>
      <div className="between muted">
        <span><UsersRound />{registeredCount} / {maxParticipants} registered</span>
        <span>{seatsLeft(event)} left</span>
      </div>
      <progress value={registeredCount} max={maxParticipants} aria-label="Seats filled" />
      <button className="secondary" disabled={!seatsLeft(event)} onClick={() => open('register', event)}>
        <UserRoundPlus size={17} />{seatsLeft(event) ? 'Register student' : 'Event full'}
      </button>
    </div>
  )
}

export default function EventList({ events, open, compact = false }) {
  if (compact) {
    return events.map(event => (
      <button className="list-row" key={event._id} onClick={() => open('details', event)}>
        <DateTile date={event.eventDate} />
        <span className="row-text">
          <strong>{event.title}</strong>
          <span className="muted"><MapPin />{event.venue}</span>
        </span>
        <span className={'tag ' + event.category}>{event.category}</span>
        <ChevronRight size={17} />
      </button>
    ))
  }

  return <div className="event-grid">
    {events.map(event => (
      <article key={event._id} className="panel">
        <EventDetails event={event} open={open} />
      </article>
    ))}
  </div>
}
