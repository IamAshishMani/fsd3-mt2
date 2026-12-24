import Event from '../models/Event.js'
import Registration from '../models/Registration.js'

export async function getEvents(req, res) {
  res.json(await Event.find().sort({ eventDate: 1, title: 1 }))
}

export async function addEvent(req, res) {
  const { title, description, category, venue, eventDate, maxParticipants } = req.body || {}
  const event = await Event.create({ title, description, category, venue, eventDate, maxParticipants })
  res.status(201).json(event)
}

export async function deleteEvent(req, res) {
  const event = await Event.findByIdAndDelete(req.params.id)
  if (!event) return res.status(404).json({ message: 'Event not found.' })

  await Registration.deleteMany({ eventId: event._id })
  res.json({ message: 'Event deleted.' })
}
