export const ROLES = {
  DONOR: 'donor',
  ADMIN: 'admin',
  ORPHANAGE_HEAD: 'orphanage_head',
}

export const DEMO_OTP = '123456'

export const ADMIN_USER_ID = 'u2'

export const ITEM_CATEGORIES = [
  { id: 'clothes', label: 'Clothes' },
  { id: 'food', label: 'Food' },
  { id: 'books', label: 'Books' },
  { id: 'used_assets', label: 'Used Assets' },
  { id: 'etc', label: 'Etc.' },
]

export const ITEM_CONDITIONS = ['New', 'Like new', 'Good (used)', 'Fair (usable)']

export const QUANTITY_UNITS = ['pieces', 'pairs', 'kg', 'boxes', 'sets', 'packets']

export const DEMO_USERS = [
  {
    id: 'u1',
    role: ROLES.DONOR,
    name: 'Priya Sharma',
    email: 'donor@demo.com',
    password: 'donor123',
    phone: '9876543210',
    aadhar: 'XXXX-XXXX-9012',
  },
  {
    id: 'u2',
    role: ROLES.ADMIN,
    name: 'Admin User',
    email: 'admin@demo.com',
    password: 'admin123',
  },
  {
    id: 'u3',
    role: ROLES.ORPHANAGE_HEAD,
    name: 'Rev. Thomas Mathew',
    email: 'head@demo.com',
    password: 'head123',
    orphanageId: 'o1',
  },
]

export const ORPHANAGES = [
  {
    id: 'o1',
    name: 'Hope Home Orphanage',
    location: 'Pune, Maharashtra',
    children: 48,
    needs: 'Winter jackets, rice packs, storybooks',
    verified: true,
  },
  {
    id: 'o2',
    name: 'Little Angels Care',
    location: 'Bangalore, Karnataka',
    children: 32,
    needs: 'Uniforms, notebooks, blankets',
    verified: true,
  },
  {
    id: 'o3',
    name: 'New Dawn Shelter',
    location: 'Chennai, Tamil Nadu',
    children: 56,
    needs: 'Laptops, rice bags, sports gear',
    verified: true,
  },
]

export const INITIAL_DONATIONS = [
  {
    id: 'd1',
    donorId: 'u1',
    donorName: 'Priya Sharma',
    donorPhone: '9876543210',
    orphanageId: 'o1',
    orphanageName: 'Hope Home Orphanage',
    category: 'Books',
    categoryId: 'books',
    itemName: 'Storybooks (English/Hindi)',
    quantity: 20,
    unit: 'pieces',
    condition: 'Good (used)',
    description: 'Mixed ages 6–12',
    date: '2025-11-12',
    status: 'donated',
    headFeedback: 'Thank you — books are very useful for our children.',
  },
]