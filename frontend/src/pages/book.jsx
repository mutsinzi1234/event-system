import axios from 'axios'
import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

const API = 'http://localhost:4000'

function EditModal({ booking, onClose, onSaved }) {
  const [time, setTime] = useState(booking?.time || '')
  const [location, setLocation] = useState(booking?.location || '')
  const [date, setDate] = useState(booking?.date ? booking.date.slice(0, 10) : '')
  const [saving, setSaving] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await axios.put(`${API}/book/${booking._id}`, { time, location, date })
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
        <h2 className="text-xl font-bold text-gray-800 mb-4">Edit Booking</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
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

export default function Book() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [time, setTime] = useState('')
  const [location, setLocation] = useState('')
  const [date, setDate] = useState('')
  const { isAuthenticated } = useAuth()

  const fetchBookings = async () => {
    try {
      const res = await axios.get(`${API}/books`)
      setBookings(res.data.books)
    } catch (err) {
      console.error('Failed to fetch bookings:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!time || !location || !date) return
    try {
      await axios.post(`${API}/book`, { time, location, date })
      setTime(''); setLocation(''); setDate('')
      fetchBookings()
    } catch (err) {
      console.error('Failed to add:', err)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this booking?')) return
    try {
      await axios.delete(`${API}/book/${id}`)
      fetchBookings()
    } catch (err) {
      console.error('Failed to delete booking:', err)
    }
  }

  useEffect(() => { fetchBookings() }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Bookings</h1>

      {isAuthenticated && (
        <form onSubmit={handleAdd} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-8 flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Time</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Location</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Event location" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
          <div className="flex-1 min-w-[140px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Date</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">Add Booking</button>
        </form>
      )}

      {bookings.length === 0 ? (
        <p className="text-gray-500 text-center py-12">No bookings yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {bookings.map((b) => (
            <div key={b._id} className="bg-white rounded-xl shadow-md p-5 border border-gray-100">
              <p className="text-gray-800 font-medium text-lg">{b.location}</p>
              <p className="text-sm text-gray-500 mt-1">
                {b.date ? new Date(b.date).toLocaleDateString() : ''} {b.time ? `at ${b.time}` : ''}
              </p>
              {isAuthenticated && (
                <div className="flex gap-3 mt-4">
                  <button onClick={() => setEditing(b)} className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors">Edit</button>
                  <button onClick={() => handleDelete(b._id)} className="text-sm text-red-500 hover:text-red-700 transition-colors">Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {editing && <EditModal booking={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); fetchBookings() }} />}
    </div>
  )
}
