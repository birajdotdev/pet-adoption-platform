import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";
import Navbar from "../Header/Navbar";

const Layout = () => {
  return (
    <>
      <Navbar />
      <main className="relative w-full h-screen px-20">
        <Outlet />
      </main>
      {/* <Footer /> */}
    </>
  );
};

export default Layout;
