import { Navigate, createBrowserRouter } from "react-router-dom";
import App from "./App";
import AppLayout from "@/components/layout/AppLayout";
import { ROUTE_PAGES } from "@/constants/pages";
import Dashboard from "@/pages/Dashboard/Dashboard";

const routes = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        Component: AppLayout,
        children: [
          {
            index: true,
            element: <Navigate to={ROUTE_PAGES.dashboard} replace />,
          },
          { path: ROUTE_PAGES.dashboard, Component: Dashboard },
          {
            path: `${ROUTE_PAGES.foodItems.root}/*`,
            lazy: async () => {
              const module = await import("./pages/FoodItems/FoodItemsRouting");
              return { Component: module.default };
            },
          },
        ],
      },
    ],
  },
]);

export default routes;
