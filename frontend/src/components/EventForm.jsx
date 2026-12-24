export default function EventForm({ onSave, busy }) {
  function submit(e) {
    e.preventDefault()
    const event = Object.fromEntries(new FormData(e.target))
    event.maxParticipants = Number(event.maxParticipants)
    onSave(event)
  }

  return (
    <form onSubmit={submit}>
      <label>Event title
        <input name="title" placeholder="e.g. Web Development Workshop" maxLength="100" required />
      </label>
      <label>Description
        <textarea name="description" placeholder="What will students learn or do?" rows="3" maxLength="1000" required />
      </label>
      <div className="form-row">
        <label>Category
          <select name="category" defaultValue="" required>
            <option value="" disabled>Select category</option>
            <option>Workshop</option>
            <option>Seminar</option>
            <option>Hackathon</option>
            <option>Competition</option>
          </select>
        </label>
        <label>Event date
          <input type="date" name="eventDate" required />
        </label>
      </div>
      <div className="form-row">
        <label>Venue
          <input name="venue" placeholder="e.g. Lab 3" maxLength="100" required />
        </label>
        <label>Max participants
          <input type="number" name="maxParticipants" placeholder="e.g. 50" min="1" required />
        </label>
      </div>
      <button className="primary" disabled={busy}>{busy ? 'Saving…' : 'Add event'}</button>
    </form>
  )
}
