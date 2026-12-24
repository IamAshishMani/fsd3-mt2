import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import EventList from '../components/EventList'

export default function Events({ events, open }) {
  const [search, setSearch] = useState('')
  const matches = events.filter(event => event.title.toLowerCase().includes(search.trim().toLowerCase()))
  return <>
    <div className="page-title between">
      <h1>Events</h1>
      <button className="primary" onClick={() => open('add')}><Plus />Add event</button>
    </div>
    <div className="filters">
      <label className="search">
        <Search /><input type="search" aria-label="Search events" placeholder="Search by event title" value={search}
          onChange={e => setSearch(e.target.value)} />
      </label>
    </div>
    {matches.length ? <EventList events={matches} open={open} /> :
      <div className="empty panel">{events.length ? 'No events match your search.' : 'Add your first event to get started.'}</div>}
  </>
}
