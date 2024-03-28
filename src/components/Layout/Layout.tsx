import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import Navbar from "../Header/Navbar";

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
