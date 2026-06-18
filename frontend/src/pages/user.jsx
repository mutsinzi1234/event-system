import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'

const API = 'http://localhost:4000'

function EditModal({ user, onClose, onSaved }) {
  const [email, setEmail] = useState(user?.email || '')
  const [password, setPassword] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const body = { email }
      if (password) body.password = password
      await axios.put(`${API}/user/${user._id}`, body)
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
        <h2 className="text-xl font-bold text-gray-800 mb-4">Edit User</h2>
        <form onSubmit={handleSave} className="space-y-4">
          <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="New password (leave blank to keep)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition-colors disabled:opacity-50">{saving ? 'Saving...' : 'Save'}</button>
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default function User() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { isAuthenticated } = useAuth()

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/users`)
      setUsers(res.data.users)
    } catch (err) {
      console.error('Failed:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    if (!email || !password) return
    try {
      await axios.post(`${API}/user`, { email, password })
      setEmail(''); setPassword('')
      fetchUsers()
    } catch (err) {
      console.error('Failed to add:', err)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return
    try {
      await axios.delete(`${API}/user/${id}`)
      fetchUsers()
    } catch (err) {
      console.error('Failed to delete:', err)
    }
  }

  useEffect(() => { fetchUsers() }, [])

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Users</h1>

      {isAuthenticated && (
        <form onSubmit={handleAdd} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mb-8 flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Email</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="user@example.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="block text-xs font-medium text-gray-500 mb-1">Password</label>
            <input className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="••••••••" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">Add User</button>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" /></div>
      ) : users.length === 0 ? (
        <p className="text-gray-500 text-center py-12">No users yet.</p>
      ) : (
        <div className="space-y-3">
          {users.map((u) => (
            <div key={u._id} className="bg-white rounded-xl shadow-md p-5 border border-gray-100 flex items-center justify-between">
              <p className="text-gray-800 font-medium">{u.email}</p>
              {isAuthenticated && (
                <div className="flex gap-3">
                  <button onClick={() => setEditing(u)} className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
                  <button onClick={() => handleDelete(u._id)} className="text-sm text-red-500 hover:text-red-700">Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {editing && <EditModal user={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); fetchUsers() }} />}
    </div>
  )
}
