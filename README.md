# 📊 Portfolio Dashboard

A full-stack **Portfolio Dashboard** application built using **Node.js** and **Next.js** to track stock investments, calculate real-time portfolio performance, and visualize insights such as profit/loss, sector-wise allocation, and portfolio trends.

---

##  Features

- Live stock price (CMP) fetching
- Automatic calculation of:
  - Total Investment
  - Present Value
  - Gain / Loss (₹ and %)
- Sector-wise portfolio analysis
- Portfolio percentage allocation
- Interactive charts using Recharts
- Clean and modern dark-mode UI
- Graceful handling of unavailable financial data

---

##  Tech Stack

### Frontend
- Next.js
- TypeScript
- Tailwind CSS
- Recharts

### Backend
- Node.js
- Express.js
- Yahoo Finance (unofficial API)

---

## 🔄 Data Flow

1. Portfolio data is stored in a JSON file with stock details.
2. Backend fetches **Current Market Price (CMP)** using Yahoo Finance.
3. Backend calculates:
   - Investment = Purchase Price × Quantity
   - Present Value = CMP × Quantity
   - Gain / Loss = Present Value − Investment
4. Frontend fetches processed data from backend API.
5. Data is visualized using charts and tables.

## 🌐 Deployment

- **Frontend**: Deployed on Vercel
- **Backend**: Deployed on Render

---

## ▶️ Running Locally

### Backend
```bash
cd backend
npm install
npm start

### Frontend

cd frontend
npm install
npm run dev
