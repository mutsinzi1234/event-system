import axios from 'axios'
import { useEffect, useState } from 'react'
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

export default function View() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const { isAuthenticated } = useAuth()

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/users`)
      setUsers(res.data.users)
    } catch (err) {
      console.error('Failed to fetch users:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return
    try {
      await axios.delete(`${API}/user/${id}`)
      fetchUsers()
    } catch (err) {
      console.error('Failed to delete user:', err)
    }
  }

  useEffect(() => { fetchUsers() }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Users</h1>
      {users.length === 0 ? (
        <p className="text-gray-500 text-center py-12">No users yet.</p>
      ) : (
        <div className="space-y-3">
          {users.map((user) => (
            <div key={user._id} className="bg-white rounded-xl shadow-md p-5 border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-gray-800 font-medium">{user.email}</p>
                <p className="text-gray-400 text-sm">ID: {user._id}</p>
              </div>
              {isAuthenticated && (
                <div className="flex gap-3">
                  <button onClick={() => setEditing(user)} className="text-sm text-indigo-600 hover:text-indigo-800 transition-colors">Edit</button>
                  <button onClick={() => handleDelete(user._id)} className="text-sm text-red-500 hover:text-red-700 transition-colors">Delete</button>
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
