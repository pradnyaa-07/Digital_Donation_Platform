import Layout from '../components/Layout'
import { useData } from '../context/DataContext'

export default function AdminDashboard() {
  const { donations, stats } = useData()

  return (
    <Layout title="Admin Dashboard">
      <div className="stats-row">
        <div className="stat-card admin">
          <span className="stat-card-value">{stats.donationCount}</span>
          <span className="stat-card-label">Total donations to monitor</span>
        </div>
      </div>

      <section className="panel">
        <h2>All donations</h2>
        <p className="muted">Monitor donor submissions and which orphanage was selected.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Donor</th>
                <th>Phone</th>
                <th>Orphanage</th>
                <th>Category</th>
                <th>Item</th>
                <th>Qty</th>
                <th>Condition</th>
                <th>Head feedback</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((d) => (
                <tr key={d.id}>
                  <td>{d.date}</td>
                  <td>{d.donorName}</td>
                  <td>{d.donorPhone}</td>
                  <td>{d.orphanageName}</td>
                  <td>{d.category}</td>
                  <td>{d.itemName}</td>
                  <td>
                    {d.quantity} {d.unit}
                  </td>
                  <td>{d.condition}</td>
                  <td>{d.headFeedback || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  )
}