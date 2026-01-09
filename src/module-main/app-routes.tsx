import ProtectedRoute from "@/components/ProtectedRoute";
import React from "react";

const Home = React.lazy(() => import("./pages/home"));
const Login = React.lazy(() => import("./pages/login"));
const LoginCallback = React.lazy(() => import("./pages/loginCallback"));

export const mainRoutes = () => {
  return [
    {
      path: "/home",
      element: <ProtectedRoute />,
      children: [
        {
          index: true,
          element: <Home />,
        },
      ],
    },
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/callback",
      element: <LoginCallback />,
    },
  ];
};
