import { createBrowserRouter } from "react-router";
import { ProjectDetails } from "../components/project-section";
import HomePage from "../pages/Home";
import  RootLayout from "../layouts/RootLayout";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />, 
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/project/:projectId",
        element: <ProjectDetails />,
      },
    ],
  },
]);
