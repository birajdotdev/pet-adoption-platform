import { Outlet, useNavigate } from "react-router-dom";
import Footer from "../components/Footer/Footer";
import Navbar from "../components/Header/Navbar";
import { ToastContainer } from "react-toastify";
import { logOut, login } from "@/features/slices/authSlice";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import { useUser } from "@clerk/react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { isAdminEmail, isAdminRole } from "@/lib/adminAccess";

const Layout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoaded, isSignedIn, user } = useUser();
  const syncCurrentUser = useMutation(api.users.syncCurrentUser);
  const access = useQuery(api.auth.currentUserAccess, isSignedIn ? {} : "skip");

  useEffect(() => {
    if (isSignedIn && user) {
      const isAdmin =
        access?.isAdmin ||
        isAdminRole(user.publicMetadata.role) ||
        isAdminEmail(user.primaryEmailAddress?.emailAddress);
      const userData = {
        $id: user.id,
        name: user.fullName ?? user.username ?? undefined,
        email: user.primaryEmailAddress?.emailAddress,
        role: isAdmin ? "admin" : "user",
      };

      syncCurrentUser({
        name: userData.name,
        email: userData.email,
        imageUrl: user.imageUrl,
      }).catch((error) => {
        console.error("Failed to sync user", error);
      });
      dispatch(login(userData));
      localStorage.setItem("user", JSON.stringify(userData));
      if (isAdmin) navigate("/admin");
    } else if (isLoaded && !isSignedIn) {
      dispatch(logOut());
      localStorage.removeItem("user");
    }
  }, [
    access?.isAdmin,
    dispatch,
    isLoaded,
    isSignedIn,
    navigate,
    syncCurrentUser,
    user,
  ]);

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
      <main className="relative w-full h-fit px-10 max-w-(--breakpoint-xl) mx-auto">
        <Outlet />
        <Footer />
      </main>
    </>
  );
};

export default Layout;
