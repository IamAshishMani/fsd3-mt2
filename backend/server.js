import 'dotenv/config'
import express from 'express'
import { fileURLToPath } from 'node:url'
import connectDB from './config/db.js'
import Registration from './models/Registration.js'
import events from './routes/event.routes.js'
import registrations from './routes/registration.routes.js'

const app = express()
app.use(express.json())
app.use('/api/events', events)
app.use('/api/registrations', registrations)
app.use(express.static(fileURLToPath(new URL('../frontend/dist', import.meta.url))))

app.use((error, req, res, next) => {
  if (error.code === 11000) {
    return res.status(409).json({ message: 'That roll number or email is already registered for this event.' })
  }
  if (error.name === 'ValidationError' || error.name === 'CastError' || error.status === 400) {
    return res.status(400).json({ message: 'Check all required fields and enter valid values.' })
  }
  console.error(error.name, error.code)
  res.status(500).json({ message: 'Something went wrong. Please try again.' })
})

try {
  await connectDB()
  await Registration.init()
  const port = process.env.PORT || 5000
  app.listen(port, () => console.log(`Server listening on port ${port}`))
} catch (error) {
  console.error('Startup failed. Check your MongoDB connection and indexes.', error.name)
  process.exit(1)
}
