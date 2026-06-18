import { useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const API = 'http://localhost:4000'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) { setMessage('All fields required'); return }
    try {
      const endpoint = isRegister ? '/register' : '/login'
      const res = await axios.post(`${API}${endpoint}`, { email, password })
      login(res.data.token, res.data.user)
      navigate('/')
    } catch (err) {
      setMessage(err.response?.data?.message || 'Something went wrong')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
          {isRegister ? 'Create Account' : 'Login'}
        </h1>
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 border border-gray-100 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Username / Email</label>
            <input
              id="email"
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="dan"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-colors"
          >
            {isRegister ? 'Register' : 'Login'}
          </button>
          {message && <p className="text-sm text-center text-red-600">{message}</p>}
          <p className="text-sm text-center text-gray-500">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={() => { setIsRegister(!isRegister); setMessage('') }}
              className="text-indigo-600 hover:underline font-medium">
              {isRegister ? 'Login' : 'Register'}
            </button>
          </p>
          {!isRegister && (
            <p className="text-xs text-center text-gray-400">
              Default: <span className="font-mono">dan</span> / <span className="font-mono">dan@123</span>
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
