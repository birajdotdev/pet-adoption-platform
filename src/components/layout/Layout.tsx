import { Outlet } from "react-router-dom";
import Footer from "../footer/Footer";
import Navbar from "../nav/Navbar";

const Layout = () => {
  return (
    <>
      <Navbar />
      <main className="relative w-full h-screen">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
