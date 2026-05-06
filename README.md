# 💸 WhatsApp Expense Tracker Dashboard

A full-stack expense tracking application that allows users to track expenses directly from WhatsApp and visualize them through a live dashboard.

---

# 🚀 Features

## 📱 WhatsApp Expense Tracking

Users can send messages like:

```text
200 swiggy dinner
500 uber ride
1000 amazon shopping
```

The application automatically:

* Parses the message
* Detects category
* Saves data to MongoDB Atlas
* Updates dashboard instantly

---

# 🧠 Smart Expense Categorization

The app automatically categorizes expenses using rule-based parsing.

| Keyword                | Category  |
| ---------------------- | --------- |
| swiggy, zomato, food   | Food      |
| uber, ola, travel      | Transport |
| amazon, shopping, gift | Shopping  |
| others                 | Other     |

---

# 📊 Dashboard Features

## ✅ Live Expense Dashboard

* Total expenses
* Expense list
* Category breakdown
* Pie chart visualization

## 🔍 Filters & Search

* Filter by category
* Search expenses by keyword

## ✏️ Full CRUD Operations

* Add expense manually
* Edit expense
* Delete expense

## ⏱ Human-Friendly Timestamps

Example:

```text
6 May 2026, 9:18 AM
```

---

# 🛠️ Tech Stack

## Frontend

* HTML
* CSS
* JavaScript
* Chart.js

## Backend

* Node.js
* Express.js
* Mongoose

## Database

* MongoDB Atlas

## Messaging Integration

* Twilio WhatsApp Sandbox
* ngrok

---

# 📂 Project Structure

```text
expense-chat-bot/
│
├── index.html
├── styles.css
├── scripts.js
├── main.js
├── package.json
└── README.md
```

---

# ⚙️ Setup Instructions

# 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd expense-chat-bot
```

---

# 2️⃣ Install Dependencies

```bash
npm install
```

Required packages:

```bash
npm install express mongoose cors
```

---

# 3️⃣ Setup MongoDB Atlas

* Create MongoDB Atlas cluster
* Create database user
* Whitelist IP address
* Copy connection string

Update `main.js`:

```js
mongoose.connect("YOUR_MONGODB_CONNECTION_STRING")
```

---

# 4️⃣ Setup Twilio WhatsApp Sandbox

* Create Twilio account
* Activate WhatsApp Sandbox
* Connect your WhatsApp number

---

# 5️⃣ Start Backend Server

```bash
node main.js
```

Expected output:

```text
MongoDB Connected
Server running
```

---

# 6️⃣ Start ngrok

```bash
ngrok http 3000
```

Copy generated HTTPS URL.

Example:

```text
https://abcd1234.ngrok-free.dev
```

---

# 7️⃣ Configure Twilio Webhook

In Twilio Sandbox:

```text
WHEN A MESSAGE COMES IN:
https://your-ngrok-url.ngrok-free.dev/webhook
```

Method:

```text
POST
```

---

# 8️⃣ Run Frontend

Open:

```text
index.html
```

OR use VS Code Live Server.

---

# 📡 API Endpoints

## Get All Expenses

```http
GET /expenses
```

---

## Get Summary

```http
GET /summary
```

---

## Add Expense

```http
POST /add-expense
```

---

## Delete Expense

```http
DELETE /expense/:id
```

---

## Update Expense

```http
PUT /expense/:id
```

---

# 📸 Example Expense Object

```json
{
  "amount": 500,
  "category": "Transport",
  "note": "uber ride",
  "time": "2026-05-06T09:18:00.000Z"
}
```

---

# 🔮 Future Improvements

* 🌙 Dark mode
* 📅 Date filters
* 📈 Advanced analytics
* 📤 CSV export
* 🔔 Budget alerts
* 🧠 AI-based categorization
* 👥 Multi-user support
* 📷 OCR bill scanning

---

# 🎯 Learning Outcomes

This project demonstrates:

* REST API development
* MongoDB integration
* CRUD operations
* Frontend-backend communication
* Webhooks
* Cloud database usage
* Real-time dashboard updates
* Third-party API integration

---

# 👨‍💻 Author

Built by Chirag Kushwaha 🚀
