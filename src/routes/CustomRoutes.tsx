import Login from "@/pages/Login/Login";
import Signup from "@/pages/Signup/Signup";
import { Route, Routes } from "react-router-dom";
import UserRoutes from "./UserRoutes";

const CustomRoutes = () => (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/signup" element={<Signup />} />
    <Route path="/*" element={<UserRoutes />} />
    {/* <Route path="*" element={<h1>404 Not Found</h1>} /> */}
  </Routes>
);
export default CustomRoutes;
