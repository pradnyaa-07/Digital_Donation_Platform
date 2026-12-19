import { useState } from 'react'
import Layout from '../components/Layout'
import NotificationPanel from '../components/NotificationPanel'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'

export default function OrphanageHeadDashboard() {
  const { user } = useAuth()
  const { donations, submitHeadFeedback } = useData()
  const incoming = donations.filter((d) => d.orphanageId === user.orphanageId)
  const [drafts, setDrafts] = useState({})

  const handleSubmit = (id) => {
    const ok = submitHeadFeedback(id, drafts[id] || '')
    if (ok) setDrafts((d) => ({ ...d, [id]: '' }))
  }

  return (
    <Layout title="Orphanage Head Dashboard">
      <NotificationPanel />

      <section className="panel">
        <h2>Donations for your orphanage</h2>
        {incoming.length === 0 ? (
          <p className="muted">No donations yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Donor</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Your feedback</th>
                </tr>
              </thead>
              <tbody>
                {incoming.map((d) => (
                  <tr key={d.id}>
                    <td>{d.date}</td>
                    <td>
                      {d.donorName}
                      <br />
                      <span className="muted">{d.donorPhone}</span>
                    </td>
                    <td>
                      {d.category}: {d.itemName}
                      <br />
                      <span className="muted">{d.description}</span>
                    </td>
                    <td>
                      {d.quantity} {d.unit}
                    </td>
                    <td>{d.headFeedback || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="panel panel-highlight">
        <h2>Review &amp; feedback to donor</h2>
        <p className="muted">Your message is saved and sent to the donor as a notification.</p>
        {incoming.length === 0 ? (
          <p className="muted">No donations to review yet.</p>
        ) : (
          <ul className="confirm-list">
            {incoming.map((d) => (
              <li key={d.id} className="confirm-item feedback-item">
                <div>
                  <strong>
                    {d.itemName} from {d.donorName}
                  </strong>
                  {d.headFeedback && (
                    <p className="muted">Last feedback: {d.headFeedback}</p>
                  )}
                </div>
                <div className="feedback-form">
                  <textarea
                    rows={2}
                    placeholder="Write review or thank-you feedback for the donor…"
                    value={drafts[d.id] ?? ''}
                    onChange={(e) => setDrafts((prev) => ({ ...prev, [d.id]: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => handleSubmit(d.id)}
                  >
                    Send to donor
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Layout>
  )
}