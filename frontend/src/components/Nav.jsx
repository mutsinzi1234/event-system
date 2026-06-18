import { NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/event', label: 'Event' },
  { to: '/user', label: 'Add User' },
  { to: '/view', label: 'Users' },
  { to: '/book', label: 'Book' },
]

export default function Nav() {
  const { user, logout, isAuthenticated } = useAuth()

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <NavLink to="/" className="text-white font-bold text-xl tracking-tight">
            Event System
          </NavLink>
          <div className="flex items-center gap-1">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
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
              <div className="flex items-center ml-2 pl-2 border-l border-white/20">
                <button
                  onClick={logout}
                  className="px-3 py-2 rounded-md text-sm font-medium text-indigo-100 hover:bg-white/10 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-sm font-medium transition-colors ml-2 ${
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
      </div>
    </nav>
  )
}
