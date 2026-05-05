import { v4 as uuid } from 'uuid'

const categories = ['Action Figures', 'Dolls', 'Board Games', 'Outdoor', 'Educational', 'Vehicles']

const products = [
  { name: 'Super Hero Action Figure', cat: 'Action Figures', price: 1299, discount: 10, stock: 24 },
  { name: 'Princess Dollhouse', cat: 'Dolls', price: 2499, discount: 15, stock: 8 },
  { name: 'Strategic Chess Board', cat: 'Board Games', price: 899, discount: 0, stock: 3 },
  { name: 'Outdoor Trampoline', cat: 'Outdoor', price: 5499, discount: 20, stock: 12 },
  { name: 'Math Learning Kit', cat: 'Educational', price: 749, discount: 5, stock: 30 },
  { name: 'RC Racing Car', cat: 'Vehicles', price: 1899, discount: 25, stock: 4 },
  { name: 'Robot Warrior Pack', cat: 'Action Figures', price: 1599, discount: 0, stock: 18 },
  { name: 'Fashion Doll Set', cat: 'Dolls', price: 999, discount: 30, stock: 2 },
  { name: 'Family Monopoly', cat: 'Board Games', price: 1199, discount: 10, stock: 15 },
  { name: 'Toy Bicycle', cat: 'Vehicles', price: 3299, discount: 0, stock: 6 },
]

const clients = [
  { id: uuid(), name: 'Aarav Sharma', email: 'aarav@example.com', phone: '+91 9876543210', address: '12 MG Road, Mumbai' },
  { id: uuid(), name: 'Priya Patel', email: 'priya@example.com', phone: '+91 9123456789', address: '45 Park Street, Kolkata' },
  { id: uuid(), name: 'Rohan Mehra', email: 'rohan@example.com', phone: '+91 9988776655', address: '88 Brigade Rd, Bangalore' },
  { id: uuid(), name: 'Anika Singh', email: 'anika@example.com', phone: '+91 9001122334', address: '7 Civil Lines, Delhi' },
  { id: uuid(), name: 'Vikram Reddy', email: 'vikram@example.com', phone: '+91 9445566778', address: '23 Jubilee Hills, Hyderabad' },
]

const statuses = ['Delivered', 'Pending', 'Cancelled', 'Delivered', 'Delivered', 'Pending']
const payments = ['UPI', 'Credit Card', 'Cash on Delivery', 'Net Banking']

export function seedData() {
  const productList = products.map((p, i) => ({
    id: uuid(),
    name: p.name,
    category: p.cat,
    description: `Premium quality ${p.name.toLowerCase()} - perfect for kids of all ages. Safe, durable and tested.`,
    price: p.price,
    discount: p.discount,
    stock: p.stock,
    image: `https://picsum.photos/seed/toy${i+1}/400/400`,
    createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  }))

  // Generate 15 sample orders across last 6 months
  const orders = []
  for (let i = 0; i < 15; i++) {
    const client = clients[i % clients.length]
    const itemCount = 1 + (i % 3)
    const items = []
    let total = 0
    for (let j = 0; j < itemCount; j++) {
      const p = productList[(i + j * 2) % productList.length]
      const qty = 1 + (j % 2)
      const finalPrice = Math.round(p.price * (1 - p.discount / 100))
      total += finalPrice * qty
      items.push({ productId: p.id, name: p.name, image: p.image, qty, price: finalPrice })
    }
    const status = statuses[i % statuses.length]
    const monthsBack = i % 6
    const date = new Date()
    date.setMonth(date.getMonth() - monthsBack)
    date.setDate(1 + (i % 27))
    orders.push({
      id: 'ORD-' + (1001 + i),
      uid: uuid(),
      customer: client,
      items,
      total,
      status,
      paymentMethod: payments[i % payments.length],
      date: date.toISOString(),
      statusHistory: [
        { status: 'Order Placed', at: date.toISOString() },
        ...(status === 'Delivered' ? [
          { status: 'Processing', at: new Date(date.getTime() + 3600000).toISOString() },
          { status: 'Shipped', at: new Date(date.getTime() + 86400000).toISOString() },
          { status: 'Delivered', at: new Date(date.getTime() + 2 * 86400000).toISOString() },
        ] : status === 'Cancelled' ? [{ status: 'Cancelled', at: new Date(date.getTime() + 7200000).toISOString() }] : []),
      ],
    })
  }

  return {
    products: productList,
    orders,
    clients,
    profile: {
      name: 'Riya Kapoor',
      email: 'riya@toytrolley.com',
      phone: '+91 9999988888',
      role: 'Admin',
      avatar: '',
      password: 'admin123',
    },
    store: {
      name: 'Toy Trolley',
      email: 'support@toytrolley.com',
      phone: '+91 1800-200-300',
      address: '101 Happy Street, Mumbai, India',
    },
    helpMessages: [],
  }
}

export { categories }
