# Premium Full Stack E-Commerce Platform

A production-ready, modern e-commerce platform built with React, Node.js, Express, and MongoDB. This platform features a sleek user interface, secure authentication, complete shopping cart functionality, Stripe payment integration, and a powerful admin dashboard.

## 🌟 Key Features

### 👤 Customer Features
- **Modern UI/UX**: Premium design with Tailwind CSS, Framer Motion animations, and full Dark Mode support.
- **Authentication**: Secure JWT-based auth with HttpOnly cookies, refresh tokens, and bcrypt hashing.
- **Product Discovery**: Advanced filtering, sorting, pagination, and text search.
- **Shopping Cart**: Persistent cart with automatic tax and shipping calculations.
- **Checkout**: Secure payment processing with Stripe Elements.
- **Order Tracking**: Order history, status timelines, and downloadable receipts.
- **User Profile**: Manage multiple shipping addresses, update passwords, and upload avatars.
- **Wishlist**: Save favorite products for later.
- **Reviews**: Verified purchase reviews with star ratings.

### 🛡️ Admin Features
- **Analytics Dashboard**: Comprehensive charts (Recharts) for revenue, order status, and top products.
- **Product Management**: Full CRUD capabilities with Cloudinary image uploads and stock alerts.
- **Category Management**: Organize products logically.
- **Order Management**: Process orders, update statuses (Pending -> Shipped -> Delivered), and process refunds.
- **User Management**: Manage roles, deactivate accounts, and monitor user growth.

---

## 🛠️ Technology Stack

**Frontend:**
- React 18 (Vite)
- Tailwind CSS v3
- React Router DOM v6
- Redux Toolkit & RTK Query
- Axios (with interceptors)
- React Hook Form + Zod
- Framer Motion
- Recharts
- Stripe React Elements

**Backend:**
- Node.js & Express.js
- MongoDB & Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- Stripe Node SDK
- Cloudinary & Multer
- Nodemailer

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (Local or Atlas)
- Stripe Account (for payments)
- Cloudinary Account (for image uploads)
- SMTP Server (e.g., Mailtrap, SendGrid for emails)

### 1. Clone & Install
Install dependencies for both backend and frontend:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Configuration

**Backend (`/backend/.env`)**
Create a `.env` file in the `backend` directory based on `.env.example`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=15m
JWT_REFRESH_SECRET=your_refresh_secret_key
JWT_REFRESH_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret

CLIENT_URL=http://localhost:5173

SMTP_HOST=sandbox.smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_pass
FROM_EMAIL=noreply@shopnest.com
FROM_NAME=ShopNest
```

**Frontend (`/frontend/.env`)**
Create a `.env` file in the `frontend` directory based on `.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

### 3. Seed the Database
Populate the database with sample categories, products, and users (including an admin):

```bash
cd backend
npm run seed
```

**Default Test Accounts:**
- **Admin**: admin@store.com / Admin@123
- **Customer**: john@example.com / Customer@123

### 4. Run the Application

Start the backend server (runs on port 5000):
```bash
cd backend
npm run dev
```

Start the frontend Vite server (runs on port 5173):
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:5173`.

---

## 🔒 Security Best Practices Implemented
- **XSS Protection**: Inputs sanitized using `xss-clean`.
- **NoSQL Injection Prevention**: Queries sanitized using `express-mongo-sanitize`.
- **Rate Limiting**: `express-rate-limit` applied to auth routes to prevent brute-force attacks.
- **HTTP Headers**: Secured via `helmet`.
- **Token Security**: Short-lived access tokens + HTTP-only, secure, same-site refresh cookies.
- **Payment Security**: PCI-compliant Stripe integration; raw card data never touches the server.

---

## 📈 Scalability Recommendations
If preparing this for a high-traffic production environment:
1. **Caching**: Implement Redis for caching product listings, categories, and session data.
2. **Search**: Replace MongoDB text search with Elasticsearch or Algolia for faster, typo-tolerant searching.
3. **Microservices**: Extract the order processing and payment webhook handling into separate serverless functions or worker queues (e.g., BullMQ).
4. **CDN**: Ensure Cloudinary assets are served via CDN (already configured).
5. **Database**: Use MongoDB Atlas with auto-scaling read replicas.

## 📝 License
This project is for educational and portfolio purposes. 
