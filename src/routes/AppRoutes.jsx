import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from "react-router-dom";

import Navbar from "../components/Navbar";

import Home from "../pages/home";
import Contact from "../pages/contact";
import Carts from "../pages/carts";


// Layout
const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};


// Router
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
  }
]);


// AppRoutes Component
const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;