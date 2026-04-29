# 🏫 École Al-Nour — Système de Gestion Scolaire

A modern, full-featured private school management dashboard built with **React + Vite**.

## ✨ Features

- 📊 **Dashboard** — stats, charts, attendance, payments, live transport
- 🎓 **Students** — enrollment, files, absences, grades
- 👩‍🏫 **Teachers** — profiles, subjects, schedule tracking
- 📚 **Classes** — levels, timetables, assignments
- 📊 **Grades** — grade entry, averages, report cards
- 💰 **Finance** — tuition fees, payments, invoices
- 🚌 **Transport** — live GPS bus tracking, routes, alerts
- 📬 **Communication** — notifications, messaging
- 🌙☀️ **Dark / Light mode** — smooth animated theme toggle

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 🗂 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   ├── ThemeToggle.jsx
│   ├── StatCard.jsx
│   ├── Badge.jsx
│   ├── DonutChart.jsx
│   ├── BarChart.jsx
│   └── TransportMap.jsx
├── pages/             # Page-level views
│   ├── Dashboard.jsx
│   ├── Students.jsx
│   ├── Teachers.jsx
│   ├── Grades.jsx
│   ├── Finance.jsx
│   ├── Transport.jsx
│   ├── Modules.jsx
│   └── ComingSoon.jsx
├── hooks/
│   └── useTheme.js    # Theme state hook
├── data/
│   └── mockData.js    # All mock data
├── styles/
│   └── global.css     # Global styles & CSS variables
├── App.jsx            # Root component + routing
└── main.jsx           # Entry point
```

## 🛠 Tech Stack

- **React 18** — UI library
- **React Router v6** — client-side routing
- **Vite** — build tool
- **CSS Variables** — theming system
- **Google Fonts** — Playfair Display + DM Sans

## 📄 License

MIT
