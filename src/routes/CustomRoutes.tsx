import Login from "@/pages/Login/Login";
import Signup from "@/pages/Signup/Signup";
import { Route, Routes } from "react-router-dom";
import Layout from "@/components/Layout/Layout";
import AboutUs from "@/pages/AboutUs/AboutUs";
import AdoptionProcess from "@/pages/AdoptionProcess/AdoptionProcess";
import Contact from "@/pages/Contact/Contact";
import FindPet from "@/pages/FindPet/FindPet";
import Home from "@/pages/Home/Home";
import PetDetails from "@/pages/PetDetails/PetDetails";

const CustomRoutes = () => (
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route path="" element={<Home />} />
      <Route path="find-a-pet" element={<FindPet />} />
      <Route path="adoption-process" element={<AdoptionProcess />} />
      <Route path="about-us" element={<AboutUs />} />
      <Route path="contact" element={<Contact />} />
      <Route path="/pet-details/:id" element={<PetDetails/>} />
    </Route>
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/*" element={<h1>404 Not Found</h1>} />
  </Routes>
);

export default CustomRoutes;
