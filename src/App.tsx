import { RouterProvider, createBrowserRouter } from "react-router-dom";
import "./App.css";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import FindPet from "./pages/FindPet/FindPet";
import AdoptionProcess from "./pages/AdoptionProcess/AdoptionProcess";
import AboutUs from "./pages/AboutUs/AboutUs";
import Contact from "./pages/Contact/Contact";
import { useEffect, useState } from "react";
import NoInternet from "./pages/NoInternet/NoInternet";
import PetDetails from "./pages/PetDetails/PetDetails";

function App() {
  const router = createBrowserRouter([
    {
      // parent route component
      element: <Layout />,
      // child route components
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/find-a-pet",
          element: <FindPet />,
        },
        {
          path: "/adoption-process",
          element: <AdoptionProcess />,
        },
        {
          path: "/about-us",
          element: <AboutUs />,
        },
        {
          path: "/contact",
          element: <Contact />,
        },
        {
          path: "/pet-details/:id",
          element: <PetDetails />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/signup",
      element: <Signup />,
    },
    {
      path: "/*",
      element: <h1>404 Not Found</h1>,
    },
  ]);

  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return <>{online ? <RouterProvider router={router} /> : <NoInternet />}</>;
}

export default App;
