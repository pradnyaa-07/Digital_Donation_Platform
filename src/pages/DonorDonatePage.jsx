import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { ITEM_CATEGORIES, ITEM_CONDITIONS, QUANTITY_UNITS } from '../data/mockData'

export default function DonorDonatePage() {
  const { user } = useAuth()
  const { orphanages, addDonation } = useData()
  const navigate = useNavigate()
  const [categoryId, setCategoryId] = useState('')
  const [orphanageId, setOrphanageId] = useState(orphanages[0]?.id || '')
  const [itemName, setItemName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [unit, setUnit] = useState('pieces')
  const [condition, setCondition] = useState('Good (used)')
  const [description, setDescription] = useState('')

  const handleDonate = (e) => {
    e.preventDefault()
    const cat = ITEM_CATEGORIES.find((c) => c.id === categoryId)
    const qty = Number(quantity)
    if (!cat || !orphanageId || !itemName.trim() || !qty) return
    addDonation({
      donorId: user.id,
      donorName: user.name,
      donorPhone: user.phone || '',
      orphanageId,
      categoryId: cat.id,
      category: cat.label,
      itemName: itemName.trim(),
      quantity: qty,
      unit,
      condition,
      description: description.trim(),
    })
    navigate('/dashboard', { state: { donateSuccess: true } })
  }

  return (
    <Layout title="Donation details">
      <p className="muted">
        <Link to="/dashboard">← Back to donor dashboard</Link>
      </p>

      <section className="panel panel-highlight">
        <h2>Enter item details</h2>
        <form className="stack-form" onSubmit={handleDonate}>
          <label>
            Category
            <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
              <option value="">Select category</option>
              {ITEM_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Orphanage
            <select value={orphanageId} onChange={(e) => setOrphanageId(e.target.value)} required>
              {orphanages.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name} — {o.location}
                </option>
              ))}
            </select>
          </label>
          <label>
            Item name
            <input value={itemName} onChange={(e) => setItemName(e.target.value)} required />
          </label>
          <div className="form-row two">
            <label>
              Quantity
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />
            </label>
            <label>
              Unit
              <select value={unit} onChange={(e) => setUnit(e.target.value)}>
                {QUANTITY_UNITS.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Condition
            <select value={condition} onChange={(e) => setCondition(e.target.value)}>
              {ITEM_CONDITIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Description
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
          </label>
          <button type="submit" className="btn btn-primary btn-lg">
            Donate
          </button>
        </form>
      </section>
    </Layout>
  )
}