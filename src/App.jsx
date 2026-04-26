import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchCurrentUser } from "./redux/feature/authSlice";
import "./App.css";
import AppLayout from "./component/layout/AppLayout.jsx";
import AdminLayout from "./component/layout/AdminLayout.jsx";
import ProtectedAdminRoute from "./component/ProtectedAdminRoute.jsx";
import Home from "./Pages/Home";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import ProductDetails from "./Pages/ProductDetails";
import NotFound from "./Pages/NotFound";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import ScrollToTop from "./component/ScrollToTop.jsx";
import WishList from "./Pages/WishList.jsx";
import Login from "./Pages/Login.jsx";
import Register from "./Pages/Register.jsx";
import Profile from "./Pages/Profile.jsx";
import Checkout from "./Pages/Checkout.jsx";
import Orders from "./Pages/Orders.jsx";
import Dashboard from "./Pages/admin/Dashboard.jsx";
import AdminProducts from "./Pages/admin/AdminProducts.jsx";
import AdminOrders from "./Pages/admin/AdminOrders.jsx";
import AdminUsers from "./Pages/admin/AdminUsers.jsx";
import { getAuthToken } from "./api/tokenStorage.js";
import { Toaster } from "react-hot-toast";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <ScrollToTop />
        <AppLayout />
      </>
    ),
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/product",
        element: <Product />,
      },
      {
        path: "/product/:id",
        element: <ProductDetails />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/wishList",
        element: <WishList />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      {
        path: "/checkout",
        element: <Checkout />,
      },
      {
        path: "/orders",
        element: <Orders />,
      },
    ],
  },
  {
    path: "/admin",
    element: (
      <ProtectedAdminRoute>
        <AdminLayout />
      </ProtectedAdminRoute>
    ),
    errorElement: <NotFound />,
    children: [
      {
        path: "/admin",
        element: <Dashboard />,
      },
      {
        path: "/admin/products",
        element: <AdminProducts />,
      },
      {
        path: "/admin/orders",
        element: <AdminOrders />,
      },
      {
        path: "/admin/users",
        element: <AdminUsers />,
      },
    ],
  },
]);

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (getAuthToken()) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch]);

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2500,
          style: { borderRadius: "12px", fontWeight: 600 },
        }}
      />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
