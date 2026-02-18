import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import { Toaster } from 'react-hot-toast';
import Home from "./component/Home"
import Login from "./component/Login"
import Register from "./component/Register"
import Auth from "./component/Auth";

function App() {
  const routingArr = createBrowserRouter([
    {
      path: "/login",
      Component: Login
    },
    {
      path: "/register",
      Component: Register
    },
    {
      path: "/",
      Component: Auth,
      children: [
        {
          path: "/",
          Component: Home
        },
      ]
    },
  ]);
  return (
    <>
      <Toaster />
      <RouterProvider router={routingArr} />
    </>
  )
}

export default App
