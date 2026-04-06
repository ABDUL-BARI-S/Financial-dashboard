# Zorvyn Finance Dashboard

A modern **personal finance dashboard** built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Zustand**.  
Track transactions, bills, goals, and spending insights with multi-currency support — all in the browser with no backend required.

---



## Features

- **Dashboard Overview**: Summary cards, balance trend, spending heatmap, upcoming bills, goals widget  
- **Transactions**: CRUD, filters, search, sort, pagination, export CSV/JSON  
- **Bills & Goals**: Add, edit, recurring, notifications, progress tracking  
- **Recurring Transactions**: Templates with frequency, generate instantly  
- **Multi-Currency**: 10 currencies, live exchange rates, instant updates  
- **Insights**: Charts, category breakdown, monthly comparison, automated observations  
- **UI / UX**: Dark mode, responsive design, role-based access, smooth animations  

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| State | Zustand (persist) |
| Charts | Recharts |
| Animations | Framer Motion |
| Theme | next-themes |
| Icons | lucide-react |

---

## Quick Start

```bash
git 
cd finance-dashboard
npm install
npm run dev


src/
├── app/             # Pages: dashboard, transactions, insights, bills, goals, recurring
├── components/      # UI components & widgets
├── hooks/           # Custom hooks
├── lib/             # Utilities, mock data, formatters
├── store/           # Zustand stores for transactions, bills, goals, notifications
└── types/           # TypeScript interfaces & types



