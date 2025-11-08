# 🛒 E-Shop - Full Stack E-Commerce Cart Application

A modern, feature-rich e-commerce shopping cart application built with React, Vite, Tailwind CSS, Node.js, and Express. This project demonstrates a complete full-stack implementation with a beautiful UI, real-time cart management, and seamless checkout experience.

![Project Status](https://img.shields.io/badge/status-complete-success.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![Node.js](https://img.shields.io/badge/Node.js-Express-green.svg)

---

## 📋 Table of Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Key Features Explained](#key-features-explained)

---

## ✨ Features

### 🎯 Core Functionality
- **Product Catalog** - Browse 10 tech products with images, descriptions, and prices
- **Shopping Cart** - Add, update, and remove items with real-time updates
- **Quantity Management** - Increase/decrease product quantities with instant total recalculation
- **Checkout Process** - Secure checkout with customer information validation
- **Order Confirmation** - Detailed receipt with unique order ID and timestamp
- **Session Management** - Cart persists across page refreshes using session storage

### 💎 User Experience
- **Responsive Design** - Seamless experience on mobile, tablet, and desktop
- **Real-time Updates** - Cart badge and totals update instantly
- **Toast Notifications** - User-friendly success and error messages
- **Form Validation** - Client-side validation for name and email
- **Smooth Animations** - Slide-in cart, fade modals, and hover effects
- **Loading States** - Visual feedback during API operations

### 🔧 Technical Features
- **RESTful API** - Clean, well-structured backend API
- **Error Handling** - Comprehensive error handling on both frontend and backend
- **Session-based Cart** - UUID-based session management
- **Clean Code** - Well-commented, organized, and maintainable code
- **Separation of Concerns** - Controllers, routes, and services properly separated


## 🛠 Tech Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.2.0 | UI library for building components |
| **Vite** | 5.0.8 | Fast build tool and dev server |
| **Tailwind CSS** | 3.3.6 | Utility-first CSS framework |
| **Axios** | 1.6.0 | HTTP client for API calls |
| **React Icons** | 4.12.0 | Icon library (Feather Icons) |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | Latest | JavaScript runtime |
| **Express** | 4.18.2 | Web framework for APIs |
| **CORS** | 2.8.5 | Cross-origin resource sharing |
| **UUID** | 9.0.0 | Generate unique session IDs |

### Development Tools
- **Nodemon** - Auto-restart server on changes
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes

---

## 📥 Installation & Setup

### Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- A code editor (VS Code recommended)
- A modern web browser (Chrome, Firefox, Edge)

### Step-by-Step Installation

#### 1️⃣ Navigate to Project Directory
```bash
cd c:/Users/KIIT/Desktop/NEXORA
```

#### 2️⃣ Install Backend Dependencies
```bash
cd backend
npm install
```

**Expected Output:**
```
added 101 packages, and audited 102 packages in 4s
19 packages are looking for funding
found 0 vulnerabilities
```

**Packages Installed:**
- express@4.18.2
- cors@2.8.5
- uuid@9.0.0
- nodemon@3.0.1 (dev dependency)

#### 3️⃣ Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

**Expected Output:**
```
added 194 packages, and audited 195 packages in 10s
41 packages are looking for funding
```

**Packages Installed:**
- react@18.2.0
- react-dom@18.2.0
- vite@5.0.8
- tailwindcss@3.3.6
- axios@1.6.0
- react-icons@4.12.0
- And more...

---

## 🚀 Running the Application

### Quick Start

You need to run **two separate terminal windows** - one for backend and one for frontend.

#### Terminal 1️⃣ - Start Backend Server

```bash
cd backend
npm start
```

**Expected Output:**
```
🚀 Server is running on http://localhost:5000
```

**Backend is now running on:** `http://localhost:5000`

---

#### Terminal 2️⃣ - Start Frontend Development Server

```bash
cd frontend
npm run dev
```

**Expected Output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**Frontend is now running on:** `http://localhost:3000`

---

### 🌐 Access the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

You should see the E-Shop homepage with the product grid!

---

### Development Mode (with Auto-Reload)

For development with automatic restart on file changes:

**Backend (with Nodemon):**
```bash
cd backend
npm run dev
```

**Frontend (with Vite HMR):**
```bash
cd frontend
npm run dev
```

Both servers will automatically reload when you make code changes!

---

## 🔌 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Products API

##### Get All Products
```http
GET /api/products
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": 1,
      "name": "Wireless Bluetooth Headphones",
      "price": 79.99,
      "image": "https://images.unsplash.com/...",
      "description": "Premium sound quality with active noise cancellation"
    }
    // ... more products
  ]
}
```

##### Get Single Product
```http
GET /api/products/:id
```

**Example:** `GET /api/products/1`

---

#### 2. Cart API

##### Get Cart Items
```http
GET /api/cart
Headers: session-id: <your-session-id>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "uuid-here",
        "productId": 1,
        "name": "Wireless Bluetooth Headphones",
        "price": 79.99,
        "image": "...",
        "qty": 1
      }
    ],
    "total": 79.99,
    "itemCount": 1
  }
}
```

##### Add Item to Cart
```http
POST /api/cart
Headers: session-id: <your-session-id>
Content-Type: application/json

Body:
{
  "productId": 1,
  "qty": 2
}
```

**Response:**
```json
{
  "success": true,
  "message": "Item added to cart",
  "data": [ /* updated cart items */ ]
}
```

##### Update Cart Item Quantity
```http
PUT /api/cart/:id
Headers: session-id: <your-session-id>
Content-Type: application/json

Body:
{
  "qty": 3
}
```

##### Remove Item from Cart
```http
DELETE /api/cart/:id
Headers: session-id: <your-session-id>
```

##### Clear Entire Cart
```http
DELETE /api/cart
Headers: session-id: <your-session-id>
```

---

#### 3. Checkout API

##### Process Checkout
```http
POST /api/checkout
Headers: session-id: <your-session-id>
Content-Type: application/json

Body:
{
  "name": "John Doe",
  "email": "john@example.com",
  "cartItems": [ /* cart items */ ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Checkout successful",
  "data": {
    "orderId": "ORD-1762622561145-3XERIUNGJ",
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "items": [
      {
        "name": "Wireless Bluetooth Headphones",
        "qty": 1,
        "price": 79.99,
        "subtotal": 79.99
      }
    ],
    "total": 129.98,
    "timestamp": "2025-11-08T17:22:00.000Z",
    "message": "Thank you for your purchase!"
  }
}
```

---

## 📁 Project Structure

```
NEXORA/
│
├── backend/                          # Backend API Server
│   ├── controllers/                  # Business Logic
│   │   ├── productController.js      # Product operations
│   │   ├── cartController.js         # Cart CRUD operations
│   │   └── checkoutController.js     # Checkout processing
│   │
│   ├── routes/                       # API Routes
│   │   ├── productRoutes.js          # GET /api/products
│   │   ├── cartRoutes.js             # Cart endpoints
│   │   └── checkoutRoutes.js         # POST /api/checkout
│   │
│   ├── data/                         # Data Layer
│   │   ├── products.js               # 10 mock products
│   │   └── cart.js                   # In-memory cart storage
│   │
│   ├── server.js                     # Express server entry
│   ├── package.json                  # Dependencies
│   └── .gitignore
│
├── frontend/                         # React Frontend
│   ├── src/
│   │   ├── components/               # React Components
│   │   │   ├── Header.jsx            # Navigation + Cart Badge
│   │   │   ├── ProductGrid.jsx       # Product Listing
│   │   │   ├── ProductCard.jsx       # Product Card
│   │   │   ├── Cart.jsx              # Cart Sidebar
│   │   │   ├── CheckoutModal.jsx     # Checkout Form
│   │   │   ├── ReceiptModal.jsx      # Order Receipt
│   │   │   └── Toast.jsx             # Notifications
│   │   │
│   │   ├── services/
│   │   │   └── api.js                # Axios API Layer
│   │   │
│   │   ├── App.jsx                   # Main App Component
│   │   ├── main.jsx                  # React Entry Point
│   │   └── index.css                 # Global Styles
│   │
│   ├── index.html                    # HTML Template
│   ├── vite.config.js                # Vite Configuration
│   ├── tailwind.config.js            # Tailwind Config
│   ├── postcss.config.js             # PostCSS Config
│   ├── package.json                  # Dependencies
│   └── .gitignore
│
├── screenshots/                      # Application Screenshots
│   ├── product-grid.png
│   ├── cart-sidebar.png
│   └── order-receipt.png
│
├── README.md                         # Main Documentation
├── QUICK_START.md                    # Quick Setup Guide
├── DEMO_SCRIPT.md                    # Video Demo Script
└── PROJECT_SUMMARY.md                # Project Overview
```

---

## 🎯 Key Features Explained

### 1. Product Browsing
**How it works:**
- Frontend fetches products from `GET /api/products`
- Products are displayed in a responsive grid
- Each product card shows image, name, description, price
- Hover effects provide visual feedback

**Code Flow:**
```
ProductGrid.jsx → api.js → Backend API → products.js → Response
```

---

### 2. Shopping Cart Management

**Add to Cart:**
1. User clicks "Add to Cart" button
2. Frontend calls `POST /api/cart` with productId and qty
3. Backend adds item to session-based cart
4. Cart badge updates with new item count
5. Toast notification confirms success

**Update Quantity:**
1. User clicks + or - buttons in cart
2. Frontend calls `PUT /api/cart/:id` with new quantity
3. Backend updates cart item
4. Total recalculates automatically
5. UI updates instantly

**Remove Item:**
1. User clicks trash icon
2. Frontend calls `DELETE /api/cart/:id`
3. Backend removes item from cart
4. Cart updates with remaining items

---

### 3. Session Management

**How Sessions Work:**
- Each user gets a unique session ID (UUID)
- Session ID is stored in localStorage
- Session ID is sent with every API request
- Cart data is stored per session on backend
- Cart persists across page refreshes

**Session Flow:**
```
User visits → Generate UUID → Store in localStorage → 
Send with requests → Backend identifies cart → Return user's cart
```

---

### 4. Checkout Process

**Step-by-Step:**
1. User clicks "Proceed to Checkout"
2. Checkout modal opens with form
3. User enters name and email
4. Frontend validates input (required fields, email format)
5. On submit, calls `POST /api/checkout`
6. Backend validates data
7. Backend generates unique order ID
8. Backend creates receipt with all details
9. Backend clears cart
10. Frontend displays receipt modal
11. User sees order confirmation

**Validation Rules:**
- Name: Required, cannot be empty
- Email: Required, must be valid format (user@domain.com)

---

### 5. Real-time Updates

**Cart Badge:**
- Updates instantly when items are added
- Shows total number of items (not unique products)
- Example: 2 headphones + 1 backpack = Badge shows "3"

**Total Price:**
- Recalculates on every cart change
- Adds up: (price × quantity) for each item
- Displays with 2 decimal places

**Toast Notifications:**
- Success: Green background, checkmark icon
- Error: Red background, alert icon
- Auto-dismisses after 3 seconds
- Can be manually closed

---

### 6. Responsive Design

**Breakpoints:**
- **Mobile** (< 640px): 1 column grid
- **Tablet** (640px - 1024px): 2 column grid
- **Desktop** (> 1024px): 3-4 column grid

**Responsive Features:**
- Cart sidebar adapts to screen size
- Modals are mobile-friendly
- Touch-friendly buttons on mobile
- Optimized images for all devices

---

## 🔧 Troubleshooting

### Port Already in Use

**Backend (Port 5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Frontend (Port 3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors

Make sure:
- Backend is running on port 5000
- Frontend is running on port 3000
- CORS is enabled in backend (already configured)

---

## 🚀 Future Enhancements

### Potential Improvements:
- [ ] User authentication and login
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Product search and filtering
- [ ] Product categories
- [ ] User reviews and ratings
- [ ] Order history
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Wishlist functionality

---

## 📝 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Developer

Built as a full-stack coding assignment demonstration.

**Technologies Mastered:**
- React 18 with Hooks
- Vite Build Tool
- Tailwind CSS
- Node.js & Express
- RESTful API Design
- Session Management
- Form Validation
- Responsive Design

---

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons/) (Feather Icons)
- UI inspiration from modern e-commerce platforms

---

## ✅ Project Status

**Status:** ✅ COMPLETE  
**Ready for:** Demo, Review, Deployment  
**Last Updated:** November 8, 2025

---

**🛍️ Happy Shopping with E-Shop! 🎉**

---

*Built with ❤️ using React, Node.js, and modern web technologies*
