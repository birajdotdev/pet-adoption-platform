import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import Navbar from "../Header/Navbar";
import { ToastContainer } from "react-toastify";
import { login } from "@/features/slices/authSlice";
import authService from "@/appwrite/auth";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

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
  }, [dispatch]);

  return (
    <>
      <ToastContainer
        closeOnClick={true}
        pauseOnHover={true}
        autoClose={2000}
        className="mt-14"
      />
      <Navbar />
      <main className="relative w-full h-fit px-20">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
