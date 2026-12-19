import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES } from '../data/mockData'

const roleLabels = {
  [ROLES.DONOR]: 'Donor',
  [ROLES.ADMIN]: 'Admin',
  [ROLES.ORPHANAGE_HEAD]: 'Orphanage Head',
}

const loginOptions = [
  {
    to: { pathname: '/login', search: `?role=${ROLES.DONOR}` },
    label: 'Donor Login',
  },
  {
    to: { pathname: '/login', search: `?role=${ROLES.ADMIN}` },
    label: 'Admin Login',
  },
  {
    to: { pathname: '/login', search: `?role=${ROLES.ORPHANAGE_HEAD}` },
    label: 'Orphanage Head Login',
  },
]

function navClass({ isActive }) {
  return isActive ? 'top-nav-link active' : 'top-nav-link'
}

export default function TopNavbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const loginMenuActive =
    location.pathname === '/login' ||
    location.pathname === '/register'

  return (
    <header className="top-bar homura-nav">
      <div className="top-bar-inner homura-nav-inner">
        <Link to="/" className="brand homura-brand">
          Digital Donation Platform
        </Link>

        <nav className="top-nav" aria-label="Main navigation">
          {!isAuthenticated ? (
            <ul className="top-nav-list">
              <li>
                <NavLink to="/" end className={navClass}>
                  Home
                </NavLink>
              </li>
              <li className="nav-dropdown">
                <button
                  type="button"
                  className={`top-nav-link nav-dropdown-trigger ${loginMenuActive ? 'active' : ''}`}
                  aria-haspopup="true"
                  aria-expanded="false"
                >
                  Login
                  <span className="nav-chevron" aria-hidden>
                    ▾
                  </span>
                </button>
                <ul className="nav-dropdown-menu">
                  {loginOptions.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="nav-dropdown-item">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          ) : (
            <ul className="top-nav-list">
              <li>
                <NavLink to="/" end className={navClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/dashboard" className={navClass}>
                  Dashboard
                </NavLink>
              </li>
              {user.role === ROLES.DONOR && (
                <li>
                  <NavLink to="/dashboard/donate" className={navClass}>
                    Donate
                  </NavLink>
                </li>
              )}
              <li className="top-nav-user">
                <span className="user-pill">
                  {user.name}
                  <small>{roleLabels[user.role]}</small>
                </span>
              </li>
              <li>
                <button type="button" className="btn btn-ghost btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            </ul>
          )}
        </nav>
      </div>
    </header>
  )
}