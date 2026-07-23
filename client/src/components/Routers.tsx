import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
const Login = React.lazy(() => import("../pages/Login"));
const Profile = React.lazy(() => import("../pages/Profile"));
const Register = React.lazy(() => import("../pages/Register"));
import Layout from "./Layout";
const Home = React.lazy(() => import("../pages/Home"));

import TwoFactorAuth from "../pages/TwoFactorAuth";

const page = (element: React.ReactNode) => (
  <Suspense
    fallback={<div className="p-6 text-sm text-slate-500">Loading...</div>}
  >
    {element}
  </Suspense>
);

export const Routers = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: page(<Home />),
      },
      {
        path: "/login",
        element: page(<Login />),
      },
      {
        path: "/register",
        element: page(<Register />),
      },
      {
        path: "/profile",
        element: page(<Profile />),
      },
      {
        path: "/two-factor-validation",
        element: <TwoFactorAuth />,
      },
    ],
  },
]);
