import type { RouteObject } from "react-router-dom";
import { TaskDetailsPage } from "./components/TaskDetailsPage";
import { TasksPage } from "./components/TasksPage";

export const taskRoutes: RouteObject[] = [
  {
    path: "/tasks",
    element: <TasksPage />,
  },
  {
    path: "/tasks/:task_id",
    element: <TaskDetailsPage />,
  },
];
