# 💰 Financial Management System

> A React-based personal finance dashboard for tracking income, expenses, transactions, and financial performance with interactive charts.

[![React](https://img.shields.io/badge/React-19.2.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Recharts](https://img.shields.io/badge/Recharts-3.6.0-8884D8)](https://recharts.org/)
[![Create React App](https://img.shields.io/badge/Create%20React%20App-5.0.1-09D3AC?logo=create-react-app&logoColor=white)](https://create-react-app.dev/)

## 📌 Overview

**Financial Management System** is a frontend financial tracking application built with **React.js**.

The application allows users to record income and expenses, view financial summaries, inspect transaction history, and understand financial activity through interactive charts.

The dashboard calculates:

```text
Total Income
Total Expenses
Net Profit
```

and updates these values whenever a new transaction is added.

The project is currently implemented as a **client-side prototype** without a backend database or user authentication.

---

## ✨ Features

### 📊 Financial Dashboard

The dashboard displays three primary financial indicators:

| Metric | Description |
|---|---|
| **Total Income** | Sum of all income transactions |
| **Total Expenses** | Sum of all expense transactions |
| **Net Profit** | Total Income − Total Expenses |

The values are calculated dynamically from the current transaction list.

---

### ➕ Add Transaction

Users can create a new financial transaction through the transaction form.

Available fields:

- Transaction type
- Category
- Amount
- Date
- Description

Supported transaction types:

```text
Income
Expense
```

---

### 🗂️ Transaction Categories

Income categories currently include:

```text
Crop Sale
Government Subsidy
Other Income
```

Expense categories currently include:

```text
Other Income
Expenses
Travel
```

The available categories change based on the selected transaction type.

---

### 📋 Transaction History

All transactions are displayed in a structured table.

The table contains:

| Field | Description |
|---|---|
| Date | Transaction date |
| Type | Income or Expense |
| Category | Transaction category |
| Amount | Transaction value |
| Description | Additional transaction details |

Income and expense records are visually differentiated.

---

### 📈 Income vs Expenses Chart

The application includes a **Pie Chart** showing the distribution between:

```text
Income
Expenses
```

The chart data is generated directly from the transaction state.

---

### 📊 Category-Based Analysis

A **Bar Chart** compares income and expenses by category.

This provides a visual view of where money is being generated and spent.

The chart uses:

```text
Income
Expenses
```

as separate data series.

---

### 📱 Responsive UI

The stylesheet includes responsive breakpoints for:

- Large screens
- Tablets
- Small tablets
- Mobile phones
- Extra-small devices

The transaction table also supports horizontal scrolling for smaller screens.

---

### 🖨️ Print Support

The stylesheet includes print-specific rules.

When printing, the transaction-entry form is hidden and the financial transaction area is optimized for printing.

---

## 🧮 Financial Calculations

The system calculates income with:

```javascript
const totalIncome = transactions
  .filter((t) => t.type === "income")
  .reduce((sum, t) => sum + parseFloat(t.amount), 0);
```

Expenses are calculated similarly:

```javascript
const totalExpenses = transactions
  .filter((t) => t.type === "expense")
  .reduce((sum, t) => sum + parseFloat(t.amount), 0);
```

Net profit is:

```javascript
const netProfit = totalIncome - totalExpenses;
```

---

## 🧠 Application Flow

```text
Open Application
       │
       ▼
Load Initial Transactions
       │
       ▼
Calculate Financial Totals
       │
       ├── Total Income
       ├── Total Expenses
       └── Net Profit
       │
       ▼
Display Dashboard
       │
       ▼
Generate Charts
       │
       ▼
Add New Transaction
       │
       ▼
Update React State
       │
       ▼
Recalculate Totals & Charts
       │
       ▼
Update Transaction History
```

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| **React 19** | User interface and state management |
| **JavaScript** | Application logic |
| **CSS3** | Styling and responsive layout |
| **Recharts** | Financial data visualization |
| **React Scripts** | Development/build tooling |
| **Testing Library** | React testing support |
| **Web Vitals** | Performance measurement |

---

## 📂 Project Structure

```text
financial-management/
│
├── public/
│   ├── favicon.ico
│   ├── index.html
│   ├── logo192.png
│   ├── logo512.png
│   ├── manifest.json
│   └── robots.txt
│
├── src/
│   ├── components/
│   │   ├── AddTransaction.jsx
│   │   ├── Charts.jsx
│   │   ├── Dashboard.jsx
│   │   ├── TransactionItem.jsx
│   │   └── TransactionList.jsx
│   │
│   ├── App.css
│   ├── App.js
│   ├── App.jsx
│   ├── App.test.js
│   ├── index.css
│   ├── index.js
│   ├── logo.svg
│   ├── reportWebVitals.js
│   └── setupTests.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## 📄 Component Architecture

### `App.jsx`

The main application component manages the transaction state.

Responsibilities:

- Store transactions
- Add new transactions
- Calculate income
- Calculate expenses
- Calculate net profit
- Render dashboard
- Render charts
- Render transaction form
- Render transaction history

---

### `Dashboard.jsx`

Displays the financial summary cards:

```text
Total Income
Total Expenses
Net Profit
```

---

### `AddTransaction.jsx`

Handles the transaction creation form.

Responsibilities:

- Manage form state
- Switch between income and expense
- Load appropriate categories
- Validate required fields
- Submit transaction
- Reset the form

---

### `TransactionList.jsx`

Displays the complete transaction history.

It maps each transaction into a reusable:

```text
TransactionItem
```

component.

---

### `TransactionItem.jsx`

Displays an individual transaction row with:

- Date
- Type
- Category
- Amount
- Description

Income and expense values are formatted differently.

---

### `Charts.jsx`

Responsible for financial visualization using **Recharts**.

It currently contains:

```text
1. Income vs Expenses Pie Chart
2. Income & Expenses by Category Bar Chart
```

---

## 🎨 UI Design

The application uses a finance dashboard visual style with:

- Green financial theme
- Gradient backgrounds
- White dashboard cards
- Rounded containers
- Shadow effects
- Hover animations
- Responsive layouts
- Income/expense color coding
- Interactive chart sections

The interface is designed to make financial information easy to scan visually.

---

## 💾 Current Data Model

A transaction follows this structure:

```javascript
{
  id: 1,
  date: "2025-10-27",
  type: "income",
  category: "Crop Sale",
  amount: "15000",
  description: "rice sale"
}
```

Supported transaction properties:

| Property | Purpose |
|---|---|
| `id` | Unique transaction identifier |
| `date` | Transaction date |
| `type` | Income or expense |
| `category` | Financial category |
| `amount` | Transaction amount |
| `description` | Optional description |

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Naveenkumar291205/financial-management.git
```

### 2. Navigate Into the Project

```bash
cd financial-management
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm start
```

Open:

```text
http://localhost:3000
```

---

## 🏗️ Production Build

Create a production build with:

```bash
npm run build
```

The optimized application will be generated in:

```text
build/
```

---

## 🧪 Testing

The project includes React Testing Library and Jest configuration through Create React App.

Run:

```bash
npm test
```

> The current `App.test.js` still contains the original Create React App test that looks for a "learn react" link, so it should be updated to test the actual financial dashboard.

---

## 📊 Project Status

| Module | Status |
|---|---|
| React Application | ✅ Complete |
| Dashboard | ✅ Implemented |
| Income Tracking | ✅ Implemented |
| Expense Tracking | ✅ Implemented |
| Transaction Form | ✅ Implemented |
| Transaction History | ✅ Implemented |
| Net Profit Calculation | ✅ Implemented |
| Pie Chart | ✅ Implemented |
| Bar Chart | ✅ Implemented |
| Responsive Design | ✅ Implemented |
| Print Styles | ✅ Implemented |
| Backend API | ❌ Not included |
| Database | ❌ Not included |
| Authentication | ❌ Not included |
| Persistent Transactions | ❌ Not included |

---

## ⚠️ Current Limitations

The current application stores transactions only in **React component state**.

This means transactions added during the current session are lost when the page is refreshed.

There is currently no:

```text
Database
Backend API
User Account
Authentication
Cloud Synchronization
Long-Term Transaction Storage
```

The repository also contains both `App.js` and `App.jsx`; the active entry point imports `App.jsx`, while `App.js` remains the default Create React App starter component.

---

## 🔐 Data & Privacy

No backend financial database is currently connected.

Transaction data exists only within the running frontend application and is not persisted remotely.

For a production financial application, sensitive financial information should be protected using authenticated APIs, secure storage, authorization, validation, and encrypted transport.

---

## 📈 Recommended Future Development

### Phase 1 — Data Persistence

Add:

- MySQL or PostgreSQL
- REST API
- Transaction CRUD operations
- User accounts
- Persistent financial records

### Phase 2 — Advanced Finance Features

Add:

- Monthly reports
- Budget management
- Savings goals
- Recurring transactions
- Category management
- Date-range filtering
- Transaction search
- Edit/delete transactions
- Financial summaries

### Phase 3 — Analytics

Add:

- Monthly income trends
- Monthly expense trends
- Profit/loss analysis
- Category spending charts
- Budget vs actual charts
- Financial forecasting

### Phase 4 — Production Features

Add:

- Authentication
- Role-based access
- Secure API
- Export to CSV/PDF
- Cloud deployment
- Notifications
- Automated backups
- Audit logs

---

## 💡 Suggested Full-Stack Architecture

A production version could use:

```text
React Frontend
       │
       ▼
REST API
       │
       ▼
Flask / FastAPI / Node.js
       │
       ▼
MySQL / PostgreSQL
```

Authentication could be implemented using:

```text
JWT
+
Password Hashing
+
Role-Based Authorization
```

---

## 🎓 Learning Outcomes

This project demonstrates practical experience with:

- React functional components
- React `useState`
- Component-based architecture
- Props
- Controlled forms
- Dynamic rendering
- Array filtering and reduction
- Financial calculations
- Data visualization
- Recharts
- Responsive CSS
- CSS gradients and animations
- Table-based data presentation
- React Testing Library setup

---

## 💼 Portfolio Value

This is a useful **React dashboard project** because it demonstrates more than a basic static webpage.

It shows experience with:

```text
React
│
├── State Management
├── Forms
├── Reusable Components
├── Data Processing
├── Charts
└── Responsive UI
```

For a stronger full-stack portfolio project, connecting the current interface to a backend and database would significantly increase its depth.

---

## 👨‍💻 Author

**Naveen Kumar M**

GitHub:  
https://github.com/Naveenkumar291205

---

## 🔗 Repository

https://github.com/Naveenkumar291205/financial-management

---

## 📄 License

No explicit license file is currently included in the repository.
