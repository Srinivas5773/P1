# VasuStores - 3D Modular E-Commerce Web Platform

A high-performance, responsive 3D e-commerce platform featuring modular components, interactive 3D product cards, full shopping cart logic, real-time product search, and user/admin dashboards.

## 📋 Table of Contents
- [Features](#features)
- [Dependencies](#dependencies)
- [Installation](#installation)
- [Build](#build)
- [Run](#run)
- [Usage](#usage)
- [Testing](#testing)
- [License](#license)

---

## 🚀 Features
- **3D Interactive Product Showcase:** Perspective tilt animations, glassmorphic card design, high-res 3D product renders.
- **Full-Featured Shopping Cart:** Persistent storage, tax/shipping calculator, promo code validation.
- **Search & Filtering:** Real-time search by keywords, categories, and price ranges.
- **User & Admin Dashboards:** Order tracking history, customer analytics, and product inventory management.

---

## 📦 Dependencies
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Express**: ^4.19.2 (Backend Web Server)
- **Cors**: ^2.8.5 (CORS Middleware)
- **Jest**: ^29.7.0 (Unit Testing Engine)

---

## ⚙️ Installation
Clone the repository and install all dependencies:

```bash
# Clone repository
git clone https://github.com/Srinivas5773/P1.git
cd P1

# Install node dependencies
npm install
```

---

## 🛠️ Build
To prepare static assets and execute build pipelines:

```bash
# Execute application build
npm run build
```

---

## 🏃 Run
You can launch the application using Node.js, npm scripts, or Docker:

### Option 1: Start with npm
```bash
npm start
```

### Option 2: Start with Node.js
```bash
node server.js
```

### Option 3: Build & Run with Docker
```bash
docker build -t vasustores-ecommerce .
docker run -p 8000:8000 vasustores-ecommerce
```

Once started, open your web browser at: `http://localhost:8000`

---

## 💻 Usage
- Open `http://localhost:8000` to browse featured 3D products.
- Click **Add to Cart** to add items to your shopping cart.
- Use the **Search Bar** in the navigation header to filter products live.
- Navigate to **Cart**, **Checkout**, **My Account**, or **Admin** via the top navbar.

---

## 🧪 Testing
Execute unit test suites and generate coverage reports:

```bash
npm test
```

---

## 🔐 License
Proprietary — All rights reserved by VasuStores Team.