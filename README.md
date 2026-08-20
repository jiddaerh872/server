# 🍔 BiteSwift — Local Food Ordering Application

BiteSwift is a modern, full-stack Food Ordering Web Application built for local Nigerian food vendors and customers. Customers can browse artisan pastries and drinks, filter by category, manage a shopping cart, register/login, place orders, and track live order status.

**🔗 Live App:** [https://client-olive-seven-83.vercel.app/](https://client-olive-seven-83.vercel.app/)

> ⚠️ **Note:** The backend runs on Render's free tier, which spins down after periods of inactivity. The first request after idle time may take 20–30 seconds to respond while the server "wakes up."

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| Customer | `alex@example.com` | `password123` |
| Admin | `admin@biteswift.com` | `admin123` |

Use the admin account to access the Admin Dashboard (manage menu items, view/update all orders).

---

## 🏗️ Tech Stack & Architecture

- **Frontend**: React (Vite) + Lucide Icons + Vanilla CSS Modern Design System (Glassmorphic dark theme, responsive layout, fluid micro-animations).
- **Backend**: Node.js + Express REST API (CORS enabled, JWT Auth, bcrypt password hashing).
- **Database**: SQLite (`food_ordering.db`) with automatic table creation & initial menu seeding.

```text
+------------------+         REST API (HTTP/JSON)         +----------------------+         SQL Queries        +------------------+
|  React Client    |  -------------------------------->   |   Express Backend    |  -------------------->   | SQLite Database  |
| (Vercel)         |  <--------------------------------   |   (Render)            |  <--------------------   | (food_ordering)  |
+------------------+                                      +----------------------+                            +------------------+
```

In production, the frontend and backend are served under a **single domain**. A `vercel.json` rewrite rule on the frontend forwards all `/api/*` requests to the Render-hosted backend, so the deployed app has one clean URL with no CORS or cross-origin friction for the end user.

---

## 📁 Repository Structure

```text
capstone project/
├── server/                   <-- Express & SQLite Backend
│   ├── index.js              <-- Express server entry point
│   ├── database.js           <-- SQLite database initialization & query helpers
│   ├── seed.js               <-- Pre-seeded food menu items & demo users
│   ├── middleware/
│   │   └── auth.js          <-- JWT Authentication Middleware
│   └── routes/
│       ├── auth.js          <-- POST /register, POST /login, GET /me
│       ├── menu.js          <-- GET /api/menu (filters, categories, search)
│       └── orders.js        <-- POST /api/orders, GET /api/orders
│
└── client/                   <-- React Frontend (Vite)
    ├── index.html            <-- Main HTML & Google Fonts
    ├── vite.config.js        <-- Vite dev-server API proxy (local dev only)
    ├── vercel.json            <-- Production rewrite: /api/* -> Render backend
    └── src/
        ├── App.jsx           <-- Main layout & page routing state
        ├── index.css         <-- Modern design system & CSS variables
        ├── context/
        │   ├── AuthContext.jsx   <-- User login state & JWT token handler
        │   └── CartContext.jsx   <-- Shopping cart state & price calculator
        ├── components/
        │   ├── Navbar.jsx        <-- Header navigation & cart counter
        │   ├── Footer.jsx        <-- Footer
        │   ├── FoodCard.jsx      <-- Food card with badges & add to cart
        │   ├── CategoryFilter.jsx<-- Search bar & category pill buttons
        │   ├── CartModal.jsx     <-- Cart drawer with subtotal/tax calculation
        │   ├── AuthModal.jsx     <-- Login & Register modal
        │   └── OrderStatusBadge.jsx <-- Status pill ('Preparing', 'Delivered')
        └── pages/
            ├── MenuPage.jsx      <-- Browse food items & search
            ├── CheckoutPage.jsx  <-- Delivery address & payment method
            ├── OrdersPage.jsx    <-- Order history & real-time status tracking
            └── AdminDashboardPage.jsx <-- Admin: manage menu items & all orders
```

---

## 🗄️ Database Schema

### `users` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Unique User ID |
| `name` | TEXT | NOT NULL | User's full name |
| `email` | TEXT | UNIQUE NOT NULL | Account email address |
| `password` | TEXT | NOT NULL | Hashed password (bcrypt) |
| `phone` | TEXT | | Phone number for delivery |
| `is_admin` | INTEGER | DEFAULT 0 | Admin access flag |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Registration timestamp |

### `menu_items` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Menu item ID |
| `name` | TEXT | NOT NULL | Food item title |
| `description` | TEXT | | Detailed food description |
| `price` | REAL | NOT NULL | Item price in Naira (₦) |
| `category` | TEXT | NOT NULL | Pastries, Drinks |
| `image_url` | TEXT | | Image URL |
| `badge` | TEXT | | Best Seller, Chef Special, Popular, etc. |
| `is_available` | INTEGER | DEFAULT 1 | Availability toggle |

### `orders` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Order ID |
| `user_id` | INTEGER | FOREIGN KEY(users.id) | User who placed order |
| `customer_name` | TEXT | NOT NULL | Customer name |
| `customer_phone` | TEXT | NOT NULL | Phone number |
| `delivery_address` | TEXT | NOT NULL | Delivery address |
| `total_amount` | REAL | NOT NULL | Total including tax & fee |
| `status` | TEXT | DEFAULT 'Preparing' | Pending, Preparing, Ready, Delivered |
| `payment_method` | TEXT | DEFAULT 'Cash on Delivery' | Cash / Card on delivery |
| `notes` | TEXT | | Special delivery notes |
| `created_at` | DATETIME | DEFAULT CURRENT_TIMESTAMP | Order timestamp |

### `order_items` Table
| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | INTEGER | PRIMARY KEY AUTOINCREMENT | Line item ID |
| `order_id` | INTEGER | FOREIGN KEY(orders.id) | Order reference |
| `menu_item_id` | INTEGER | FOREIGN KEY(menu_items.id) | Food item reference |
| `item_name` | TEXT | NOT NULL | Name of food item |
| `quantity` | INTEGER | NOT NULL | Quantity ordered |
| `price_per_unit` | REAL | NOT NULL | Unit price at time of order |

---

## ⚡ How to Run Locally

### 1. Start Backend Server
```bash
cd server
npm install
npm start
```
The server will start at `http://localhost:5000`. On first run, it automatically initializes `food_ordering.db` and seeds the default menu items plus a demo customer and admin user (see credentials above).

### 2. Start Frontend React App
In a new terminal window:
```bash
cd client
npm install
npm run dev
```
Open your browser at `http://localhost:5173`. In local development, `vite.config.js` proxies `/api` requests to `http://localhost:5000` automatically.

---

## 🚀 REST API Endpoints

### Authentication
- `POST /api/auth/register` — Create a new customer account
- `POST /api/auth/login` — Log in with email & password
- `GET /api/auth/me` — Get current authenticated user profile

### Food Menu
- `GET /api/menu` — Fetch all menu items (supports `?category=Pastries` and `?search=samosa`)
- `GET /api/menu/:id` — Fetch specific item details
- `POST /api/menu` — (Admin) Create a new menu item
- `PUT /api/menu/:id` — (Admin) Update a menu item
- `DELETE /api/menu/:id` — (Admin) Delete a menu item

### Orders
- `POST /api/orders` — Place a new order (requires JWT token)
- `GET /api/orders` — Get current user's order history & status (requires JWT token)
- `GET /api/orders/:id` — Get single order details

### Health Check
- `GET /api/health` — Confirms the backend is running

---

## 🌐 Deployment

BiteSwift is deployed as two connected services, presented to the user under **one single URL**:

- **Backend** — deployed on [Render](https://render.com) as a Web Service running `node server/index.js`, with `PORT` set automatically by the platform.
- **Frontend** — deployed on [Vercel](https://vercel.com) from the `client/` directory (build command `npm run build`, output directory `dist`).
- **Connecting the two** — `client/vercel.json` contains a rewrite rule that forwards all `/api/*` requests from the Vercel domain to the Render backend:

```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://server-xkzy.onrender.com/api/:path*"
    }
  ]
}
```

This means the browser only ever talks to the Vercel domain — Vercel transparently proxies API calls to Render behind the scenes, so there's no separate backend URL exposed to the end user.
