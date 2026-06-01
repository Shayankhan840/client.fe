import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from "react-router-dom";

import Navbar from "../components/Navbar";
import LoginPage from "../pages/loginPage";
import Home from "../pages/home";
import Contact from "../pages/contact";
import Carts from "../pages/carts";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};
// Layout
const AuthLayout = () => {
  return <Outlet />;
};
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'carts',
        element: <Carts />
      },
      {
        path: 'contact',
        element: <Contact />
      }
    ]
  },

  {
    path: '/ ',
    element: <AuthLayout />,
    children: [
      {
        path: 'login',
        element: <LoginPage />
      }
    ]
  }
]);

// AppRoutes Component
const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;