import mongoose from 'mongoose'

const requiredText = { type: String, required: true, trim: true }

const eventSchema = new mongoose.Schema({
  title: { ...requiredText, maxlength: 100 },
  description: { ...requiredText, maxlength: 1000 },
  category: { ...requiredText, enum: ['Workshop', 'Seminar', 'Hackathon', 'Competition'] },
  venue: { ...requiredText, maxlength: 100 },
  eventDate: { type: Date, required: true },
  maxParticipants: { type: Number, required: true, min: 1, validate: Number.isSafeInteger },
  registeredCount: { type: Number, default: 0 }
}, { timestamps: true })

export default mongoose.model('Event', eventSchema)
