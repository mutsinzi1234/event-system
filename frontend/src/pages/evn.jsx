import axios from 'axios'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API = 'http://localhost:4000'

function EditModal({ event, onClose, onSaved }) {
  const [name, setName] = useState(event?.name || '')
  const [title, setTitle] = useState(event?.title || '')
  const [date, setDate] = useState(event?.date ? event.date.slice(0, 10) : '')
  const [saving, setSaving] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await axios.put(`${API}/event/${event._id}`, { name, title, date })
      onSaved()
    } catch (err) {
      console.error('Save failed', err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Event</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition-colors disabled:opacity-50">{saving ? 'Saving...' : 'Save'}</button>
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function Evn() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const { isAuthenticated } = useAuth()

  const fetchEvents = async () => {
    try {
      const res = await axios.get(`${API}/events`)
      setEvents(res.data.events)
    } catch (err) {
      console.error('Failed to fetch events:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!name || !title || !date) return
    try {
      await axios.post(`${API}/event`, { name, title, date })
      setName(''); setTitle(''); setDate('')
      fetchEvents()
    } catch (err) {
      console.error('Failed to add event:', err)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this event?')) return
    try {
      await axios.delete(`${API}/event/${id}`)
      fetchEvents()
    } catch (err) {
      console.error('Failed to delete event:', err)
    }
  }

  useEffect(() => { fetchEvents() }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Events</h1>

      {isAuthenticated && (
        <form onSubmit={handleAdd} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-8 flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Title</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Event title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Date</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">Add Event</button>
        </form>
      )}

      {events.length === 0 ? (
        <p className="text-gray-500 text-center py-12">No events yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <div key={event._id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800">{event.title}</h2>
              <p className="text-gray-500 mt-1">by {event.name}</p>
              {event.date && (
                <p className="text-sm text-gray-400 mt-2">
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
                  })}
                </p>
              )}
              {isAuthenticated && (
                <div className="flex gap-3 mt-4">
                  <button onClick={() => setEditing(event)} className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors">Edit</button>
                  <button onClick={() => handleDelete(event._id)} className="text-sm text-red-500 hover:text-red-700 transition-colors">Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {editing && <EditModal event={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); fetchEvents() }} />}
    </div>
  )
}
