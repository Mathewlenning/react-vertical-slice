import { createBrowserRouter, Navigate } from "react-router-dom";
import { taskRoutes } from "../features/Tasks/routes";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate replace to="/tasks" />,
  },
  ...taskRoutes,
]);
