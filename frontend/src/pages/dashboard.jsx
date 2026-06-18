import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API = 'http://localhost:4000'

const statCards = [
  { label: 'Events', path: '/event', color: 'from-indigo-500 to-indigo-600', icon: '📅' },
  { label: 'Users', path: '/user', color: 'from-purple-500 to-purple-600', icon: '👤' },
  { label: 'Bookings', path: '/book', color: 'from-pink-500 to-pink-600', icon: '🎫' },
]

export default function Dashboard() {
  const [counts, setCounts] = useState({ events: 0, users: 0, bookings: 0 })
  const [recent, setRecent] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [evRes, usRes, bkRes] = await Promise.all([
          axios.get(`${API}/events`),
          axios.get(`${API}/users`),
          axios.get(`${API}/books`),
        ])
        const events = evRes.data.events || []
        const users = usRes.data.users || []
        const bookings = bkRes.data.books || []
        setCounts({ events: events.length, users: users.length, bookings: bookings.length })

        const combined = [
          ...events.map((e) => ({ type: 'event', label: e.title, detail: e.name, date: e.date, id: e._id })),
          ...bookings.map((b) => ({ type: 'booking', label: b.location, detail: b.time, date: b.date, id: b._id })),
        ].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0)).slice(0, 5)
        setRecent(combined)
      } catch (err) {
        console.error('Dashboard fetch failed:', err)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-8">Overview of your event system</p>

      <div className="grid gap-6 sm:grid-cols-3 mb-10">
        {statCards.map(({ label, path, color, icon }) => (
          <Link key={label} to={path} className={`bg-gradient-to-br ${color} rounded-xl shadow-lg p-6 text-white hover:scale-[1.02] transition-transform`}>
            <div className="text-3xl mb-2">{icon}</div>
            <p className="text-4xl font-bold">{counts[label.toLowerCase()]}</p>
            <p className="text-indigo-100 mt-1">{label}</p>
          </Link>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h2>
        {recent.length === 0 ? (
          <p className="text-gray-400 text-sm">No recent activity.</p>
        ) : (
          <div className="space-y-3">
            {recent.map((item, i) => (
              <div key={`${item.id}-${i}`} className="flex items-center gap-3 text-sm">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="text-gray-800 font-medium">{item.label}</span>
                <span className="text-gray-400">{item.detail}</span>
                {item.date && (
                  <span className="text-gray-400 ml-auto">{new Date(item.date).toLocaleDateString()}</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
