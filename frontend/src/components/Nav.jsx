import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/evn', label: 'Events' },
  { to: '/event', label: 'Add Event' },
  { to: '/user', label: 'Add User' },
  { to: '/view', label: 'Users' },
  { to: '/book', label: 'Book' },
]

export default function Nav() {
  const { user, logout, isAuthenticated } = useAuth()

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16 gap-4 overflow-x-auto">
        <NavLink to="/" className="text-white font-bold text-xl tracking-tight shrink-0">
          Event System
        </NavLink>
        <div className="flex items-center gap-1">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-indigo-100 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <button
              onClick={logout}
              className="ml-2 pl-2 border-l border-white/20 px-3 py-2 rounded-md text-sm font-medium text-indigo-100 hover:bg-white/10 hover:text-white whitespace-nowrap transition-colors"
            >
              Logout
            </button>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `ml-2 px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-indigo-100 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  )
}
