import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "@/layout/Layout";
import ProtectedRoute from "./ProtectedRoute";
import {
  Login,
  Signup,
  AboutUs,
  AdoptionProcess,
  Contact,
  FindPet,
  Home,
  PetDetails,
} from "@/pages";
import AdminLayout from "@/layout/AdminLayout";
import Pets from "@/pages/Pets/Pets";
import AddPets from "@/pages/Pets/pages/AddPets";
import EditPets from "@/pages/Pets/pages/EditPets";
import EditUsers from "@/pages/Users/pages/EditUsers";
import Users from "@/pages/Users/Users";
import AdminRoutes from "./AdminRoutes";
import Subscribers from "@/pages/Subscribers/subscribers";
import { useEffect } from "react";

const CustomRoutes = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Routes>
      {/* Public Paths */}
      <Route path="/" element={<Layout />}>
        <Route path="" element={<Home />} />
        <Route path="find-a-pet" element={<FindPet />} />
        <Route path="adoption-process" element={<AdoptionProcess />} />
        <Route path="about-us" element={<AboutUs />} />
        <Route path="contact" element={<Contact />} />
        <Route path="pet-details/:id" element={<PetDetails />} />
        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<h1>Profile</h1>} />
          <Route path="visit-form" element={<h1>Visit Form</h1>} />
          <Route path="enquiry-form/:id" element={<h1>Enquiry Form</h1>} />
        </Route>
      </Route>
      {/* Admin Paths */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AdminRoutes />}>
          <Route path="/admin/" element={<AdminLayout />}>
            <Route path="" element={<h1>Dashboard</h1>} />
            <Route path="pets/" element={<Pets />}>
              <Route path="add" element={<AddPets />} />
              <Route path="edit/:id" element={<EditPets />} />
              <Route path="view/:id" element={<h1>View Pet</h1>} />
            </Route>
            <Route path="users/" element={<Users />}>
              <Route path="edit/:id" element={<EditUsers />} />
              <Route path="view/:id" element={<h1>View User</h1>} />
            </Route>
            <Route path="pets-enquiry" element={<h1>Pets Enquiry</h1>} />
            <Route path="visit-book" element={<h1>Visit Book</h1>} />
            <Route path="subscribers" element={<h1>Subscribers</h1>} />
          </Route>
          <Route path="users/" element={<Users />}>
            <Route path="edit/:id" element={<EditUsers />} />
            <Route path="view/:id" element={<h1>View User</h1>} />
          </Route>
          <Route path="pets-enquiry" element={<h1>Pets Enquiry</h1>} />
          <Route path="visit-book" element={<h1>Visit Book</h1>} />
          <Route path="subscribers" element={<Subscribers />} />
        </Route>
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/*" element={<h1>404 Not Found</h1>} />
    </Routes>
  );
};

export default CustomRoutes;
