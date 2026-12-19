import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Layout from '../components/Layout'
import NotificationPanel from '../components/NotificationPanel'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'

export default function DonorDashboard() {
  const { user } = useAuth()
  const { donations } = useData()
  const location = useLocation()
  const myDonations = donations.filter((d) => d.donorId === user.id)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    if (location.state?.donateSuccess) {
      setSuccess(true)
      window.history.replaceState({}, document.title)
      const t = setTimeout(() => setSuccess(false), 4000)
      return () => clearTimeout(t)
    }
  }, [location.state])

  return (
    <Layout title="Donor Dashboard">
      {success && (
        <p className="info-banner">Donation sent! The orphanage head has been notified.</p>
      )}

      <section className="panel donor-cta-panel">
        <h2>Ready to give?</h2>
        <p className="muted">Add item details and choose an orphanage on the next page.</p>
        <Link to="/dashboard/donate" className="btn btn-primary btn-lg">
          Donate
        </Link>
      </section>

      <NotificationPanel />

      <section className="panel">
        <h2>My donations</h2>
        {myDonations.length === 0 ? (
          <p className="muted">No donations yet. Click Donate above to start.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Orphanage</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Orphanage feedback</th>
                </tr>
              </thead>
              <tbody>
                {myDonations.map((d) => (
                  <tr key={d.id}>
                    <td>{d.date}</td>
                    <td>{d.orphanageName}</td>
                    <td>
                      {d.category}: {d.itemName}
                    </td>
                    <td>
                      {d.quantity} {d.unit}
                    </td>
                    <td>{d.headFeedback || 'Waiting for review…'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </Layout>
  )
}