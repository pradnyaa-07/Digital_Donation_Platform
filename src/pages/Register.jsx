import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import AuthShell from '../components/AuthShell'
import AuthVisual from '../components/AuthVisual'
import { useAuth } from '../context/AuthContext'
import { ORPHANAGES, ROLES } from '../data/mockData'

function resolveRegisterRole(param) {
  if (param === ROLES.ORPHANAGE_HEAD) return ROLES.ORPHANAGE_HEAD
  return ROLES.DONOR
}

export default function Register() {
  const [searchParams] = useSearchParams()
  const role = resolveRegisterRole(searchParams.get('role'))
  const isHead = role === ROLES.ORPHANAGE_HEAD
  const { registerDonor, registerOrphanageHead, loginError, setLoginError } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    aadhar: '',
    orphanageId: ORPHANAGES[0]?.id ?? '',
    password: '',
    confirm: '',
  })

  const loginPath = `/login?role=${role}`

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoginError('')
    if (form.password.length < 6) {
      setLoginError('Password must be at least 6 characters.')
      return
    }
    if (form.password !== form.confirm) {
      setLoginError('Passwords do not match.')
      return
    }

    const ok = isHead
      ? registerOrphanageHead({
          name: form.name,
          email: form.email,
          phone: form.phone,
          orphanageId: form.orphanageId,
          password: form.password,
        })
      : registerDonor({
          name: form.name,
          email: form.email,
          phone: form.phone,
          aadhar: form.aadhar,
          password: form.password,
        })

    if (ok) navigate(loginPath)
  }

  return (
    <AuthShell>
      <div className="auth-page auth-page-split">
        <div className="auth-page-form">
        <div className="auth-card auth-card-wide">
          <Link to={loginPath} className="back-link">
            ← Back to {isHead ? 'orphanage head' : 'donor'} login
          </Link>
          <h1>{isHead ? 'Orphanage head sign up' : 'Donor sign up'}</h1>
          <p className="auth-sub">
            {isHead
              ? 'Register your care home account — then log in with OTP.'
              : 'Name, Email, Phone, Aadhar — then log in with OTP.'}
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </label>
            <label>
              Phone
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </label>
            {isHead ? (
              <label>
                Orphanage
                <select
                  value={form.orphanageId}
                  onChange={(e) => setForm({ ...form, orphanageId: e.target.value })}
                  required
                >
                  {ORPHANAGES.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name} — {o.location}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <label>
                Aadhar number
                <input
                  value={form.aadhar}
                  onChange={(e) => setForm({ ...form, aadhar: e.target.value })}
                  placeholder="12-digit ID"
                  required
                />
              </label>
            )}
            <label>
              Password
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </label>
            <label>
              Confirm password
              <input
                type="password"
                value={form.confirm}
                onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                required
              />
            </label>
            {loginError && <p className="form-error">{loginError}</p>}
            <button type="submit" className="btn btn-primary btn-block">
              Create account
            </button>
          </form>

          <p className="register-link">
            Already have an account? <Link to={loginPath}>Log in</Link>
          </p>
        </div>
        </div>
        <AuthVisual />
      </div>
    </AuthShell>
  )
}