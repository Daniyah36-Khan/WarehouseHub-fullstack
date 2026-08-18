# WarehouseHub — Amazon Warehouse Store Management System

A modern, Amazon-inspired warehouse management web application built as a
Frontend Internship Assignment (U Devs).

> **Note on branding:** the UI uses Amazon's signature navy (#131921) and
> orange (#FF9900) color palette and an Amazon-style wordmark logo,
> **not** Amazon's actual trademarked logo asset — that mark is Amazon's
> IP and isn't reproduced here.

## Tech Stack (exactly as specified in the assignment)

- HTML5
- CSS3
- Tailwind CSS
- React.js
- React Router
- Context API / useState
- LocalStorage
- Git & GitHub

Additional libraries used for the bonus features: `recharts` (dashboard
charts) and `lucide-react` (icons).

## Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

No backend is required — all data (users, products, categories,
suppliers, stock logs, orders, wastage) is persisted in the browser via
`localStorage`.

**Demo login:** the app seeds no default user — click **Create an
account** on first run to sign up, then sign in.

## Folder Structure

```
src/
  components/   Navbar, Sidebar, DataTable, Modal, ConfirmDialog, KpiCard, Logo, ProtectedRoute
  pages/        Login, Signup, Dashboard, Products, Categories, Suppliers,
                StockIn, StockOut, Orders, Wastage, Reports, Settings
  layouts/      AuthLayout, MainLayout
  context/      AuthContext, DataContext, ToastContext
  hooks/        useLocalStorage, useDarkMode
  utils/        storage.js, calculations.js, exportCsv.js
  assets/
```

## Required Pages ✅

Login, Signup, Dashboard, Products, Categories, Suppliers, Stock In,
Stock Out, Orders, Wastage, Reports, Settings — all implemented.

## Product Fields ✅

Product Name, SKU, Barcode, Category, Supplier, Cost Price, Selling
Price, Quantity, Status, Date.

## Business Logic ✅

- **Stock In** increases the selected product's quantity and logs the
  transaction.
- **Stock Out** reduces quantity (blocked if requested qty exceeds
  available stock) and logs the transaction.
- **Orders**: moving an order out of "Pending" status automatically
  deducts the ordered quantities from stock.
- **Profit** = (Selling Price − Cost Price) × Quantity, aggregated
  across inventory and netted against wastage loss for the dashboard
  KPI.
- **Loss** is derived from recorded **Wastage** (cost price × wasted
  qty).
- **Low stock alert**: any product at or below the configurable
  threshold (Settings page, default 10) is flagged in the navbar bell,
  the dashboard, and inline in the Products table.

## Dashboard KPIs ✅

Total Products, Total Stock, Orders, Revenue, Profit, Loss, Wastage,
Pending Orders — plus a category stock pie chart and an orders-by-status
bar chart.

## Bonus Features Implemented ✅

- **Dark mode** — toggle in navbar and Settings, persisted to
  localStorage.
- **Charts** — Recharts pie/bar charts on the Dashboard.
- **Export CSV** — Products, Orders, and Wastage reports export as
  `.csv` from the Reports page.
- **Search** — every data table has a live search box.
- **Pagination** — every data table paginates results.
- **Toasts** — success/error toast notifications on every create,
  update, and delete action.

## Responsive Design

Sidebar collapses to a slide-over drawer on mobile/tablet; tables
scroll horizontally on small screens; KPI grid reflows from 4 → 2
columns.

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Amazon Warehouse Store Management System - frontend assignment"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

Then email the repository link (with this README and screenshots) to
`info@udevs.company`, `info@udevs-hub.com`, and
`udevsofficial25@gmail.com` before the deadline (27 July, 6:00 PM PKT).
