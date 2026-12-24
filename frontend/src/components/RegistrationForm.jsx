import { useState } from 'react'
import { formatDate, seatsLeft } from './EventList'

export default function RegistrationForm({ events, event, onAdd, onSave, busy }) {
  const [id, setId] = useState(event?._id || '')
  const selected = events.find(item => item._id === id)

  if (!events.some(item => seatsLeft(item) > 0)) {
    return <>
      <p>{events.length ? 'All events are full.' : 'Add an event before registering a student.'}</p>
      <button className="primary" onClick={onAdd}>Add event</button>
    </>
  }

  function submit(e) {
    e.preventDefault()
    onSave(Object.fromEntries(new FormData(e.target)))
  }

  return (
    <form onSubmit={submit}>
      <label>Event
        <select name="eventId" value={id} onChange={e => setId(e.target.value)} required>
          <option value="" disabled>Select an event</option>
          {events.map(item => (
            <option key={item._id} value={item._id} disabled={!seatsLeft(item)}>
              {item.title}{item._id !== id && ' · ' + formatDate(item.eventDate)}{!seatsLeft(item) && ' (Full)'}
            </option>
          ))}
        </select>
        {selected && <small>{formatDate(selected.eventDate)} · {selected.venue} · {seatsLeft(selected)} left</small>}
      </label>
      <label>Student name
        <input name="studentName" placeholder="Full name" maxLength="100" required />
      </label>
      <div className="form-row">
        <label>Roll number
          <input name="rollNumber" placeholder="Roll number" maxLength="100" required />
        </label>
        <label>Department
          <input name="department" placeholder="e.g. CSE" maxLength="100" required />
        </label>
      </div>
      <label>Email
        <input type="email" name="email" placeholder="student@example.edu" maxLength="100" required />
      </label>
      <button className="primary" disabled={busy}>{busy ? 'Registering…' : 'Register student'}</button>
    </form>
  )
}
