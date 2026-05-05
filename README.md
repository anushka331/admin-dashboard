# Toy Trolley 🧸 Admin Dashboard

A complete admin dashboard for a toy e-commerce store, built with Next.js 14 (App Router), Tailwind CSS, Recharts, React Hook Form and localStorage as the data store.

## ✨ Features

- 📊 **Dashboard** — Stats cards, Recharts revenue bar chart, low-stock alerts, recent orders
- 📦 **Products** — Grid, search, category filter, add/edit/delete with image upload
- 🛒 **Orders** — Table with status filters, bulk-mark-as-delivered, detailed order view with status timeline
- 📈 **Sales** — Revenue stats, monthly Recharts chart, top 5 products, CSV export
- ⚙️ **Settings** — Store info, theme toggle (light/dark), reset all data
- 👤 **Profile** — Avatar upload, profile edit, password change
- 💬 **Help** — FAQ accordion, quick guides, contact form
- 🌗 **Theme** — Persistent light/dark mode

## 🚀 Quick Start

```bash
# 1. Install dependencies (yarn recommended, npm also works)
yarn install
# or
npm install

# 2. Run dev server
yarn dev
# or
npm run dev

# 3. Open in browser
# http://localhost:3000
```

The app will redirect to `/dashboard` and auto-seed sample data on first load
(10 toy products, 15 orders, 5 clients) — all stored in your browser localStorage.

## 📁 Project Structure

```
toy-trolley-export/
├── app/
│   ├── layout.js              # Root layout with sidebar + header + theme provider
│   ├── page.js                # Redirects to /dashboard
│   ├── globals.css            # Tailwind + theme tokens
│   ├── dashboard/page.js      # Stats, chart, low stock, recent orders
│   ├── products/
│   │   ├── page.js            # Product grid + search + filter
│   │   ├── add/page.js        # Add product form (live preview)
│   │   └── [id]/edit/page.js  # Edit product (controlled form)
│   ├── orders/
│   │   ├── page.js            # Orders table + bulk actions
│   │   └── [id]/page.js       # Order detail + timeline + status update
│   ├── sales/page.js          # Revenue charts + top products + export
│   ├── settings/page.js       # Store info + theme + reset
│   ├── profile/page.js        # Profile + avatar + password
│   └── help/page.js           # FAQ + guides + contact
├── components/
│   ├── admin/
│   │   ├── AppShell.js        # Layout wrapper
│   │   ├── Sidebar.js         # Navigation sidebar
│   │   ├── Header.js          # Top bar with theme/bell/avatar
│   │   ├── StatCard.js        # Reusable stat card
│   │   └── StatusBadge.js     # Order status pill
│   └── ui/                    # shadcn/ui components
├── lib/
│   ├── store.js               # React Context store (auth, products, orders, theme)
│   ├── seed.js                # Sample data seeder
│   └── utils.js
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** + shadcn/ui components
- **React Context** for global state (instead of Zustand — same effect, no extra dep)
- **React Hook Form** for form validation
- **Recharts** for bar charts
- **Lucide React** for icons
- **Sonner** for toasts
- **localStorage** for data persistence

## 💾 Data

Data is stored in `localStorage` under:
- `tt_data_v1` — products, orders, clients, profile, store info
- `tt_theme` — `light` or `dark`

To reset all data, go to **Settings → Danger Zone → Reset All Data**.

## 💡 Default Credentials (mock)

- Profile name: **Riya Kapoor**
- Password (for change-password form): `admin123`

## 📜 License

Free to use for learning, demos, and personal projects. 🎉
