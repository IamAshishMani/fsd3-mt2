import { useState } from 'react'
import { Search, UserRoundPlus } from 'lucide-react'
import { formatDate } from '../components/EventList'

export function StudentAvatar({ name }) {
  const initials = name.split(/\s+/).slice(0, 2).map(word => word[0]).join('')
  const color = ['purple', 'peach', 'blue', 'green'][name.charCodeAt(0) % 4]
  return <span className={'avatar ' + color} aria-hidden="true">{initials.toUpperCase()}</span>
}

export default function Registrations({ events, registrations, open }) {
  const [eventId, setEventId] = useState('')
  const [search, setSearch] = useState('')
  const results = registrations.filter(student =>
    (!eventId || student.eventId?._id === eventId) &&
    [student.studentName, student.rollNumber, student.email].some(
      value => value.toLowerCase().includes(search.toLowerCase().trim())
    )
  )

  return <>
    <div className="page-title between">
      <h1>Registrations</h1>
      <button className="primary" onClick={() => open('register')}><UserRoundPlus />Register student</button>
    </div>
    <div className="filters">
      <label className="search">
        <Search /><input type="search" aria-label="Search students" placeholder="Search by name, roll number or email"
          value={search} onChange={e => setSearch(e.target.value)} />
      </label>
      <select aria-label="Filter by event" value={eventId} onChange={e => setEventId(e.target.value)}>
        <option value="">All events</option>
        {events.map(event => <option key={event._id} value={event._id}>{event.title} · {formatDate(event.eventDate)}</option>)}
      </select>
    </div>
    <div className="panel table-wrap">
      {results.length ? <table>
        <thead>
          <tr><th>Student</th><th>Roll number</th><th>Department</th><th>Event</th><th>Registered on</th></tr>
        </thead>
        <tbody>
          {results.map(({ _id, studentName, email, rollNumber, department, eventId: event, createdAt }) => (
            <tr key={_id}>
              <td><div className="student"><StudentAvatar name={studentName} />
                <div><strong>{studentName}</strong><small>{email}</small></div>
              </div></td>
              <td data-label="Roll number">{rollNumber}</td>
              <td data-label="Department">{department}</td>
              <td data-label="Event"><div>{event?.title}{event && <small>{formatDate(event.eventDate)} · {event.venue}</small>}</div></td>
              <td data-label="Registered on">{new Date(createdAt).toLocaleDateString('en-GB', { dateStyle: 'medium' })}</td>
            </tr>
          ))}
        </tbody>
      </table> : <div className="empty">{registrations.length ? 'No matching registrations.' : 'No students registered yet.'}</div>}
    </div>
  </>
}
