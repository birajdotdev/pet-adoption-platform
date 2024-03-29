import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import Navbar from "../Header/Navbar";
import { ToastContainer } from "react-toastify";

const Layout = () => {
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
