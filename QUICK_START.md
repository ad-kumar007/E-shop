# 🚀 Quick Start Guide

Get the E-Commerce Cart application running in 3 simple steps!

## ⚡ Fast Setup (5 minutes)

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 3: Run the Application

**Open two terminal windows:**

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```
✅ Backend running at: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
✅ Frontend running at: http://localhost:3000

### Step 4: Open Your Browser
Navigate to: **http://localhost:3000**

---

## 🎯 What You'll See

1. **Homepage** - 10 tech products in a beautiful grid
2. **Add to Cart** - Click buttons to add products
3. **Cart Icon** - Shows item count in header
4. **Cart Sidebar** - Manage quantities and remove items
5. **Checkout** - Enter name and email
6. **Receipt** - View order confirmation

---

## 🧪 Test the Features

### Test Cart Functionality:
1. Add 3 different products
2. Increase quantity of one item
3. Decrease quantity of another
4. Remove one item
5. Check that total updates correctly

### Test Checkout:
1. Click "Proceed to Checkout"
2. Try submitting empty form (see validation)
3. Try invalid email (see error)
4. Enter valid data and submit
5. View receipt with order details

---

## 🔍 API Testing (Optional)

Test the backend API directly:

### Get All Products:
```bash
curl http://localhost:5000/api/products
```

### Add to Cart:
```bash
curl -X POST http://localhost:5000/api/cart \
  -H "Content-Type: application/json" \
  -H "session-id: test-session" \
  -d '{"productId": 1, "qty": 2}'
```

### Get Cart:
```bash
curl http://localhost:5000/api/cart \
  -H "session-id: test-session"
```

---

## 🛠 Troubleshooting

### Port Already in Use?

**Backend (Port 5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

**Frontend (Port 3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installing?

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Issues?

Make sure backend is running on port 5000 and frontend on port 3000.

---

## 📦 Project Structure Overview

```
NEXORA/
├── backend/          # Express API server
│   ├── controllers/  # Business logic
│   ├── routes/       # API endpoints
│   ├── data/         # Mock data
│   └── server.js     # Entry point
│
├── frontend/         # React + Vite app
│   ├── src/
│   │   ├── components/  # React components
│   │   └── services/    # API calls
│   └── index.html
│
└── README.md         # Full documentation
```

---

## 🎓 Next Steps

1. ✅ Run the application
2. ✅ Test all features
3. ✅ Review the code
4. ✅ Read the full README.md
5. ✅ Check out DEMO_SCRIPT.md for video guide
6. ✅ Customize and extend!

---

## 💡 Development Tips

### Hot Reload:
Both servers support hot reload:
- Backend: Uses nodemon (if you run `npm run dev`)
- Frontend: Vite provides instant HMR

### Code Quality:
- All code is commented
- Follows React best practices
- Clean separation of concerns
- Error handling throughout

### Customization Ideas:
- Change product data in `backend/data/products.js`
- Modify colors in `frontend/tailwind.config.js`
- Add new features to components
- Integrate real database

---

**Happy Coding! 🎉**

Need help? Check the full README.md for detailed documentation.
