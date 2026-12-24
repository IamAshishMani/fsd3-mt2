import mongoose from 'mongoose'

const requiredText = { type: String, required: true, trim: true, maxlength: 100 }

const registrationSchema = new mongoose.Schema({
  studentName: requiredText,
  rollNumber: { ...requiredText, uppercase: true },
  email: { ...requiredText, lowercase: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  department: requiredText,
  eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true }
}, { timestamps: true })

registrationSchema.index({ eventId: 1, rollNumber: 1 }, { unique: true })
registrationSchema.index({ eventId: 1, email: 1 }, { unique: true })

export default mongoose.model('Registration', registrationSchema)
