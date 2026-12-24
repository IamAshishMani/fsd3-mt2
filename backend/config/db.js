import mongoose from 'mongoose'

export default async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error('Set MONGODB_URI in backend/.env')
  await mongoose.connect(process.env.MONGODB_URI, { dbName: 'CampusEventDB' })
  console.log('Connected to CampusEventDB')
}
