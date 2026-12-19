import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { DEMO_OTP, DEMO_USERS, ROLES } from '../data/mockData'

const AuthContext = createContext(null)

const STORAGE_KEY = 'dds_auth_user'
const REGISTERED_KEY = 'dds_registered_donors'
const REGISTERED_HEADS_KEY = 'dds_registered_heads'

function loadStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function loadRegisteredDonors() {
  try {
    const raw = localStorage.getItem(REGISTERED_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveRegisteredDonors(list) {
  localStorage.setItem(REGISTERED_KEY, JSON.stringify(list))
}

function loadRegisteredHeads() {
  try {
    const raw = localStorage.getItem(REGISTERED_HEADS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveRegisteredHeads(list) {
  localStorage.setItem(REGISTERED_HEADS_KEY, JSON.stringify(list))
}

function allDonorAccounts() {
  const demoDonors = DEMO_USERS.filter((u) => u.role === ROLES.DONOR)
  return [...demoDonors, ...loadRegisteredDonors()]
}

function allHeadAccounts() {
  const demoHeads = DEMO_USERS.filter((u) => u.role === ROLES.ORPHANAGE_HEAD)
  return [...demoHeads, ...loadRegisteredHeads()]
}

function findAccount(email, role) {
  const normalized = email.trim().toLowerCase()
  if (role === ROLES.DONOR) {
    return allDonorAccounts().find((u) => u.email.toLowerCase() === normalized)
  }
  if (role === ROLES.ORPHANAGE_HEAD) {
    return allHeadAccounts().find((u) => u.email.toLowerCase() === normalized)
  }
  return DEMO_USERS.find((u) => u.email.toLowerCase() === normalized && u.role === role)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadStoredUser)
  const [loginError, setLoginError] = useState('')
  const [pendingOtp, setPendingOtp] = useState(null)

  const registerDonor = useCallback(({ name, email, phone, aadhar, password }) => {
    setLoginError('')
    const normalized = email.trim().toLowerCase()
    if (allDonorAccounts().some((u) => u.email.toLowerCase() === normalized)) {
      setLoginError('Email already registered. Please login.')
      return false
    }
    const entry = {
      id: `u${Date.now()}`,
      role: ROLES.DONOR,
      name: name.trim(),
      email: normalized,
      password,
      phone: phone.trim(),
      aadhar: aadhar.trim(),
    }
    saveRegisteredDonors([...loadRegisteredDonors(), entry])
    return true
  }, [])

  const registerOrphanageHead = useCallback(({ name, email, phone, orphanageId, password }) => {
    setLoginError('')
    const normalized = email.trim().toLowerCase()
    if (allHeadAccounts().some((u) => u.email.toLowerCase() === normalized)) {
      setLoginError('Email already registered. Please login.')
      return false
    }
    if (!orphanageId) {
      setLoginError('Please select your orphanage.')
      return false
    }
    const entry = {
      id: `uh${Date.now()}`,
      role: ROLES.ORPHANAGE_HEAD,
      name: name.trim(),
      email: normalized,
      password,
      phone: phone.trim(),
      orphanageId,
    }
    saveRegisteredHeads([...loadRegisteredHeads(), entry])
    return true
  }, [])

  const requestLoginOtp = useCallback((email, password, expectedRole) => {
    setLoginError('')
    const match = findAccount(email, expectedRole)
    if (!match || match.password !== password) {
      setLoginError('Invalid email, password, or portal.')
      return false
    }
    if (match.role !== expectedRole) {
      setLoginError('This account does not belong to the selected portal.')
      return false
    }
    setPendingOtp({
      email: match.email,
      role: expectedRole,
      otp: DEMO_OTP,
      account: match,
    })
    return true
  }, [])

  const verifyLoginOtp = useCallback((enteredOtp) => {
    if (!pendingOtp) {
      setLoginError('Request OTP first.')
      return false
    }
    if (enteredOtp.trim() !== pendingOtp.otp) {
      setLoginError('Invalid OTP. Use demo OTP: 123456')
      return false
    }
    const match = pendingOtp.account
    const session = {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
      orphanageId: match.orphanageId,
      phone: match.phone,
      aadhar: match.aadhar,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    setUser(session)
    setPendingOtp(null)
    setLoginError('')
    return true
  }, [pendingOtp])

  const cancelOtp = useCallback(() => {
    setPendingOtp(null)
    setLoginError('')
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
    setPendingOtp(null)
    setLoginError('')
  }, [])

  const value = useMemo(
    () => ({
      user,
      registerDonor,
      registerOrphanageHead,
      requestLoginOtp,
      verifyLoginOtp,
      cancelOtp,
      pendingOtp,
      logout,
      loginError,
      setLoginError,
      isAuthenticated: !!user,
      demoOtp: DEMO_OTP,
    }),
    [
      user,
      registerDonor,
      registerOrphanageHead,
      requestLoginOtp,
      verifyLoginOtp,
      cancelOtp,
      pendingOtp,
      logout,
      loginError,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}