import { request } from './api'

export const getEvents = () => request('events')
export const addEvent = event => request('events', 'POST', event)
export const deleteEvent = id => request('events/' + id, 'DELETE')
