import Event from '../models/Event.js'
import Registration from '../models/Registration.js'

export async function getRegistrations(req, res) {
  const registrations = await Registration.find().sort({ createdAt: -1 }).populate('eventId')
  res.json(registrations)
}

export async function registerStudent(req, res) {
  const { studentName, rollNumber, email, department, eventId } = req.body || {}
  const student = new Registration({ studentName, rollNumber, email, department, eventId })
  await student.validate()

  // Reserve the seat atomically so two students can't take the last one.
  const event = await Event.findOneAndUpdate(
    { _id: student.eventId, $expr: { $lt: ['$registeredCount', '$maxParticipants'] } },
    { $inc: { registeredCount: 1 } }
  )
  if (!event) {
    if (await Event.exists({ _id: student.eventId })) {
      return res.status(409).json({ message: 'This event is full.' })
    }
    return res.status(404).json({ message: 'Event not found.' })
  }

  try {
    await student.save()
  } catch (error) {
    await Event.updateOne({ _id: event._id }, { $inc: { registeredCount: -1 } })
    throw error
  }

  if (!await Event.exists({ _id: event._id })) {
    await student.deleteOne()
    return res.status(404).json({ message: 'This event was deleted.' })
  }
  res.status(201).json(student)
}
