import { request } from './api'

export const getRegistrations = () => request('registrations')
export const registerStudent = student => request('registrations', 'POST', student)
