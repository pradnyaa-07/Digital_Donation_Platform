import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { INITIAL_DONATIONS, ORPHANAGES } from '../data/mockData'
import { notifyDonorFeedback, notifyNewDonation } from '../services/pledgeNotifications'

const DataContext = createContext(null)

const DONATIONS_KEY = 'dds_donations_v5'
const ORPHANAGES_KEY = 'dds_orphanages'

function loadDonations() {
  try {
    const raw = localStorage.getItem(DONATIONS_KEY)
    return raw ? JSON.parse(raw) : INITIAL_DONATIONS
  } catch {
    return INITIAL_DONATIONS
  }
}

function loadOrphanages() {
  try {
    const raw = localStorage.getItem(ORPHANAGES_KEY)
    return raw ? JSON.parse(raw) : ORPHANAGES
  } catch {
    return ORPHANAGES
  }
}

export function DataProvider({ children }) {
  const [donations, setDonations] = useState(loadDonations)
  const [orphanages, setOrphanages] = useState(loadOrphanages)

  const persistDonations = useCallback((next) => {
    setDonations(next)
    localStorage.setItem(DONATIONS_KEY, JSON.stringify(next))
  }, [])

  const addDonation = useCallback(
    (payload) => {
      const orphanage = orphanages.find((o) => o.id === payload.orphanageId)
      const entry = {
        id: `d${Date.now()}`,
        status: 'donated',
        date: new Date().toISOString().slice(0, 10),
        orphanageName: orphanage?.name || '',
        headFeedback: '',
        ...payload,
      }
      persistDonations([entry, ...donations])
      notifyNewDonation(entry)
      return entry
    },
    [donations, orphanages, persistDonations],
  )

  const submitHeadFeedback = useCallback(
    (donationId, feedback) => {
      const text = feedback.trim()
      if (!text) return false
      const donation = donations.find((d) => d.id === donationId)
      if (!donation) return false
      const updated = { ...donation, headFeedback: text }
      const next = donations.map((d) => (d.id === donationId ? updated : d))
      persistDonations(next)
      notifyDonorFeedback(updated, text)
      return true
    },
    [donations, persistDonations],
  )

  const stats = useMemo(
    () => ({
      donationCount: donations.length,
    }),
    [donations],
  )

  const value = useMemo(
    () => ({ donations, orphanages, addDonation, submitHeadFeedback, stats }),
    [donations, orphanages, addDonation, submitHeadFeedback, stats],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used within DataProvider')
  return ctx
}