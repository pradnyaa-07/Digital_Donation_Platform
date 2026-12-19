import { ADMIN_USER_ID, DEMO_USERS, ROLES } from '../data/mockData'
import { pushNotification } from './notificationService'

const REGISTERED_HEADS_KEY = 'dds_registered_heads'

function loadRegisteredHeads() {
  try {
    const raw = localStorage.getItem(REGISTERED_HEADS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function headIdForOrphanage(orphanageId) {
  const heads = [
    ...DEMO_USERS.filter((u) => u.role === ROLES.ORPHANAGE_HEAD),
    ...loadRegisteredHeads(),
  ]
  return heads.find((u) => u.orphanageId === orphanageId)?.id
}

function itemSummary(d) {
  return `${d.category}: ${d.itemName} (${d.quantity} ${d.unit})`
}

export function notifyNewDonation(donation) {
  pushNotification({
    userId: donation.donorId,
    title: 'Donation submitted',
    message: `You donated ${itemSummary(donation)} to ${donation.orphanageName}. The orphanage head has been notified.`,
    pledgeId: donation.id,
  })

  const headId = headIdForOrphanage(donation.orphanageId)
  if (headId) {
    pushNotification({
      userId: headId,
      title: 'New donation — check details',
      message: `Donor: ${donation.donorName}, Phone: ${donation.donorPhone}. ${itemSummary(donation)}. Condition: ${donation.condition}. ${donation.description || ''}`,
      pledgeId: donation.id,
    })
  }

  pushNotification({
    userId: ADMIN_USER_ID,
    title: 'Donation to monitor',
    message: `${donation.donorName} → ${donation.orphanageName}: ${itemSummary(donation)}`,
    pledgeId: donation.id,
  })
}

export function notifyDonorFeedback(donation, feedback) {
  pushNotification({
    userId: donation.donorId,
    title: 'Review & feedback from orphanage',
    message: `${donation.orphanageName} on your ${itemSummary(donation)}: "${feedback}"`,
    pledgeId: donation.id,
  })

  pushNotification({
    userId: ADMIN_USER_ID,
    title: 'Orphanage feedback recorded',
    message: `${donation.orphanageName} → ${donation.donorName}: ${feedback}`,
    pledgeId: donation.id,
  })
}