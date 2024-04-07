import { Outlet } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Header/Navbar";
import { ToastContainer } from "react-toastify";
import { login } from "@/features/slices/authSlice";
import authService from "@/appwrite/auth";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";

const Layout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      const { $id, name, email, labels } = await authService.getCurrentUser();
      const role = labels.includes("admin") ? "admin" : "user";
      const data = { $id, name, email, role };
      dispatch(login(data));
      localStorage.setItem("user", JSON.stringify(data));
    };

    fetchUser();
  }, []);

  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const scrollHandler = () => {
      if (window.scrollY > 50) {
        setIsScrolling(true);
      } else {
        setIsScrolling(false);
      }
    };

    window.addEventListener("scroll", scrollHandler);

    // Cleanup function to remove the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, []);

  return (
    <>
      <ToastContainer
        closeOnClick={true}
        pauseOnHover={true}
        autoClose={2000}
        className="mt-14"
      />
      <Navbar isScrolling={isScrolling} />
      <main className="relative w-full h-fit px-10 max-w-screen-xl mx-auto">
        <Outlet />
        <Footer />
      </main>
    </>
  );
};

export default Layout;
