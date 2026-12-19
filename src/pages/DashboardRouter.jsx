import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { ROLES } from '../data/mockData'
import AdminDashboard from './AdminDashboard'
import DonorDashboard from './DonorDashboard'
import OrphanageHeadDashboard from './OrphanageHeadDashboard'

export default function DashboardRouter() {
  const { user } = useAuth()

  if (!user) return <Navigate to="/login" replace />

  switch (user.role) {
    case ROLES.DONOR:
      return <DonorDashboard />
    case ROLES.ADMIN:
      return <AdminDashboard />
    case ROLES.ORPHANAGE_HEAD:
      return <OrphanageHeadDashboard />
    default:
      return <Navigate to="/login" replace />
  }
}