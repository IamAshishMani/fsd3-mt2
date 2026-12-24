import { useEffect, useState } from 'react'
import { CircleCheck } from 'lucide-react'
import Navbar from './components/Navbar'
import Dialog from './components/Dialog'
import EventForm from './components/EventForm'
import RegistrationForm from './components/RegistrationForm'
import { EventDetails } from './components/EventList'
import Dashboard from './pages/Dashboard'
import Events from './pages/Events'
import Registrations from './pages/Registrations'
import { getEvents, addEvent, deleteEvent } from './services/event.service'
import { getRegistrations, registerStudent } from './services/registration.service'

const pages = { dashboard: Dashboard, events: Events, registrations: Registrations }
const titles = { add: 'Add event', register: 'Register student', details: 'Event details', delete: 'Delete event?' }

function currentPage() {
  const name = location.hash.slice(1)
  return Object.hasOwn(pages, name) ? name : 'dashboard'
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [data, setData] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const [modal, setModal] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const Page = pages[page]

  async function loadData() {
    setLoadError(false)
    try {
      const [events, registrations] = await Promise.all([getEvents(), getRegistrations()])
      setData({ events, registrations })
    } catch {
      setLoadError(true)
    }
  }

  useEffect(() => {
    loadData()
    function navigate() {
      setPage(currentPage())
      setModal(null)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3000)
    return () => clearTimeout(timer)
  }, [notice])

  function open(kind, event) {
    setError('')
    setNotice('')
    setModal({ kind, event })
  }

  async function save(action, message) {
    setBusy(true)
    setError('')
    try {
      await action()
      setModal(null)
      setNotice(message)
      await loadData()
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function close() {
    if (!busy) setModal(null)
  }

  return <>
    <Navbar page={page} />
    <main className="container">
      {loadError ? <div className="panel empty" role="alert">
        Couldn’t load campus data. Check that the API and MongoDB are running.
        <button className="secondary" onClick={loadData}>Try again</button>
      </div> : data ? <Page {...data} open={open} /> : <p role="status">Loading campus events…</p>}
    </main>
    <footer> Ashish Mani Tripathi <span>·</span> Roll No. 2500320100324 </footer>

    {modal && <Dialog key={modal.kind} title={titles[modal.kind]} error={error} onClose={close} busy={busy}>
      {modal.kind === 'add' && <EventForm busy={busy} onSave={event => save(() => addEvent(event), 'Event added.')} />}
      {modal.kind === 'register' && <RegistrationForm event={modal.event} events={data.events} busy={busy}
        onAdd={() => open('add')} onSave={student => save(() => registerStudent(student), 'Student registered.')} />}
      {modal.kind === 'details' && <EventDetails event={modal.event} open={open} />}
      {modal.kind === 'delete' && <>
        <p>This will permanently delete <strong>{modal.event.title}</strong> and all its registrations
          ({modal.event.registeredCount}).</p>
        <div className="actions">
          <button className="secondary" onClick={close} disabled={busy}>Cancel</button>
          <button className="danger" disabled={busy}
            onClick={() => save(() => deleteEvent(modal.event._id), 'Event deleted.')}>Delete event</button>
        </div>
      </>}
    </Dialog>}
    {notice && <div role="status" className="notice"><CircleCheck size={19} />{notice}</div>}
  </>
}
