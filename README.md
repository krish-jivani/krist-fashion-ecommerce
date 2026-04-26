# Krist Fashion Store

Krist Fashion Store is a full-stack fashion e-commerce project built with React, Redux Toolkit, Vite, Express, MongoDB, and Mongoose. It includes a customer storefront, authentication, cart and checkout flow, order history, and an admin dashboard for product and user management.

## Highlights

- Product browsing with search, filters, sorting, and category navigation
- Product details with image gallery, reviews, and wishlist/cart actions
- Authentication and profile management
- Cart, checkout, and order history
- Admin dashboard for products, banners, orders, and users

## Tech Stack

- Frontend: React, Redux Toolkit, Vite, Axios, Tailwind CSS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Auth: JWT and bcrypt

## Local Setup

1. Install frontend dependencies:

   ```bash
   npm install
   ```

2. Install backend dependencies:

   ```bash
   cd backend
   npm install
   ```

3. Create environment files:

   Frontend `.env`

   ```bash
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

   Backend `.env`

   ```bash
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   JWT_EXPIRE=7d
   FRONTEND_URLS=http://localhost:5173
   PORT=5000
   ```

4. Run the app:

   ```bash
   # backend
   cd backend
   npm run dev

   # frontend
   npm run dev
   ```

## Notes

- The project is ready for GitHub upload after removing local environment files.
- For deployment, keep the frontend and backend environment values separate per host.
- If you add a live demo later, place the URL here so it is easy to share on LinkedIn.