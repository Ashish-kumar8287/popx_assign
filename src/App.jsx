import LandingScreen from "./components/AuthPages/LandingScreen";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./components/AuthPages/Login";
import Register from "./components/AuthPages/Register";
import Profile from "./components/AuthPages/Profile";
import Layout from "./components/Layout";

const router = createBrowserRouter([
  {
    element: <Layout />, //  Common Layout
    children: [
      { path: "/", element: <LandingScreen /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/profile", element: <Profile /> },
    ],
  },
]);
const App = () => {
  return (
    <div className="relative min-h-screen max-w-xs mx-auto bg-white">
      <RouterProvider router={router} />
    </div>
  );
};

export default App;
