import ProtectedRoute from "@/components/ProtectedRoute";
import React from "react";

const Products = React.lazy(() => import("./pages/products/list"));

export const productRoutes = () => {
  return [
    {
      path: "/products",
      element: <ProtectedRoute />,
      children: [
        {
          index: true,
          element: <Products />,
        },
      ],
    },
  ];
};
