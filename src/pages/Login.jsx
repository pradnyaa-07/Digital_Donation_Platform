import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import AuthVisual from '../components/AuthVisual'
import { useAuth } from '../context/AuthContext'
import { DEMO_OTP, DEMO_USERS, ROLES } from '../data/mockData'

const roleOptions = [
  { value: ROLES.DONOR, label: 'Donor', portal: 'Donor Portal', icon: '🎁', accent: 'badge-donor' },
  { value: ROLES.ADMIN, label: 'Admin', portal: 'Admin Portal', icon: '⚙️', accent: 'badge-admin' },
  {
    value: ROLES.ORPHANAGE_HEAD,
    label: 'Orphanage Head',
    portal: 'Orphanage Head Portal',
    icon: '🏠',
    accent: 'badge-head',
  },
]

const roleTitles = {
  [ROLES.DONOR]: 'Donor Login',
  [ROLES.ADMIN]: 'Admin Login',
  [ROLES.ORPHANAGE_HEAD]: 'Orphanage Head Login',
}

function resolveRole(param) {
  return roleOptions.some((r) => r.value === param) ? param : null
}

export default function Login() {
  const [searchParams] = useSearchParams()
  const role = resolveRole(searchParams.get('role'))
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const {
    requestLoginOtp,
    verifyLoginOtp,
    cancelOtp,
    pendingOtp,
    loginError,
    setLoginError,
    isAuthenticated,
    demoOtp,
  } = useAuth()
  const navigate = useNavigate()
  const prevRole = useRef(role)

  const roleMeta = roleOptions.find((r) => r.value === role)
  const otpStep = Boolean(pendingOtp && pendingOtp.role === role)

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true })
  }, [isAuthenticated, navigate])

  useEffect(() => {
    if (prevRole.current !== role) {
      cancelOtp()
      prevRole.current = role
    }
    if (!role) return
    const demo = DEMO_USERS.find((u) => u.role === role)
    if (demo) {
      setEmail(demo.email)
      setPassword(demo.password)
    }
    setOtp('')
    setLoginError('')
  }, [role, cancelOtp, setLoginError])

  const handleCredentials = (e) => {
    e.preventDefault()
    if (!role) return
    if (requestLoginOtp(email, password, role)) setOtp('')
  }

  const handleOtp = (e) => {
    e.preventDefault()
    if (verifyLoginOtp(otp)) navigate('/dashboard')
  }

  const demoForRole = role ? DEMO_USERS.find((u) => u.role === role) : null

  return (
    <AuthShell>
      <div className="auth-page auth-page-split">
        <div className="auth-page-form">
        <div className="auth-card">
          <Link to="/" className="back-link">
            ← Back to home
          </Link>

          {!role ? (
            <p className="auth-sub">Use the <strong>Login</strong> menu in the top navigation to pick a role.</p>
          ) : (
            <>
              <span className={`role-login-badge ${roleMeta?.accent}`}>
                {roleMeta?.icon} {roleMeta?.portal}
              </span>
              <h1>{roleTitles[role]}</h1>
              <p className="auth-sub">Email, password, then OTP (demo: {DEMO_OTP}).</p>

              {!otpStep ? (
                <form className="auth-form" onSubmit={handleCredentials}>
                  <label>
                    Email
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </label>
                  <label>
                    Password
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </label>
                  {loginError && <p className="form-error">{loginError}</p>}
                  <button type="submit" className="btn btn-primary btn-block">
                    Continue to OTP
                  </button>
                  {(role === ROLES.DONOR || role === ROLES.ORPHANAGE_HEAD) && (
                    <Link
                      to={`/register?role=${role}`}
                      className="btn btn-ghost btn-block auth-signup-btn"
                    >
                      New user? Sign up
                    </Link>
                  )}
                </form>
              ) : (
                <form className="auth-form" onSubmit={handleOtp}>
                  <div className="otp-box">
                    <strong>Enter OTP</strong>
                    <p className="muted">
                      Demo OTP: <code>{demoOtp}</code>
                    </p>
                  </div>
                  <label>
                    OTP
                    <input
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      inputMode="numeric"
                      required
                    />
                  </label>
                  {loginError && <p className="form-error">{loginError}</p>}
                  <button type="submit" className="btn btn-primary btn-block">
                    Login
                  </button>
                  <button type="button" className="btn btn-ghost btn-block" onClick={cancelOtp}>
                    Back
                  </button>
                </form>
              )}

              <div className="demo-hint">
                <p>Email: {demoForRole?.email}</p>
                <p>Password: {demoForRole?.password}</p>
              </div>
            </>
          )}
        </div>
        </div>
        <AuthVisual />
      </div>
    </AuthShell>
  )
}