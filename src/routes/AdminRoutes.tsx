import { useAppSelector } from "@/features/store";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const AdminRoutes = () => {
  const user = useAppSelector((state) => state.auth.user);

  const location = useLocation();

  return user?.role === "admin" ? (
    <Outlet />
  ) : (
    <Navigate to="/" state={{ from: location }} replace />
  );
};

export default AdminRoutes;
