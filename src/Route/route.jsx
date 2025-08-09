import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import HomePage from "../Pages/HomePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage></HomePage>,
  },
]);

export default router