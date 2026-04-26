# KRIST - Fashion Ecommerce

Full-stack fashion ecommerce application with a customer storefront and admin dashboard.

## Project Description

KRIST is a modern MERN-style ecommerce project where users can browse products, manage wishlist and cart, place orders, and track order history. It also includes an admin panel for managing products, banners, users, and order status.

## Key Features

- Customer authentication (register/login/profile)
- Product listing with search, filters, sorting, and pagination
- Product details with reviews and related products
- Cart and wishlist management
- Checkout and order history
- Admin dashboard for:
  - Product CRUD
  - Banner management
  - User management
  - Order management
- Rate limiting on auth routes for basic brute-force protection

## Tech Stack

- Frontend: React, Vite, Redux Toolkit, React Router, Axios, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB + Mongoose
- Auth/Security: JWT, bcryptjs

## Folder Structure

```text
.
|- src/                  # frontend source
|- public/               # frontend static assets
|- backend/
|  |- controllers/
|  |- models/
|  |- routes/
|  |- middleware/
|  |- config/
|  |- data/
|  |- scripts/
|- README.md
```

## Environment Variables

Create these files before running locally.

Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Backend `backend/.env`

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
FRONTEND_URLS=http://localhost:5173
PORT=5000
```

## Run Locally

1. Install frontend dependencies

```bash
npm install
```

2. Install backend dependencies

```bash
cd backend
npm install
cd ..
```

3. Start backend

```bash
cd backend
npm run dev
```

4. Start frontend (new terminal)

```bash
npm run dev
```

Frontend default: `http://localhost:5173`

## Available Scripts

Frontend (`package.json`)

- `npm run dev` - start Vite dev server
- `npm run build` - production build
- `npm run preview` - preview production build
- `npm run lint` - run ESLint

Backend (`backend/package.json`)

- `npm run dev` - start backend with nodemon
- `npm start` - start backend with node
- `npm run create-admin` - create admin user
- `npm run seed` - seed sample data
- `npm run download:images` - download product images

## Security Notes

- Do not commit `.env` files.
- Rotate keys immediately if a secret is exposed.
- Use different environment values for local, staging, and production.

## Future Improvements

- Payment flow hardening and webhook verification
- Better test coverage (unit + integration)
- CI pipeline for lint/build/test checks

## License

This project is for learning and portfolio use.
