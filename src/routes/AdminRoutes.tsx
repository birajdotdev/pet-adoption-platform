import { useUser } from "@clerk/react";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { isAdminEmail, isAdminRole } from "@/lib/adminAccess";

const AdminRoutes = () => {
  const { isLoaded, user } = useUser();
  const access = useQuery(api.auth.currentUserAccess);

  const location = useLocation();

  if (!isLoaded || access === undefined) {
    return null;
  }

  const isClerkAdmin =
    isAdminRole(user?.publicMetadata.role) ||
    isAdminEmail(user?.primaryEmailAddress?.emailAddress);

  return access.isAdmin || isClerkAdmin ? (
    <Outlet />
  ) : (
    <Navigate to="/" state={{ from: location }} replace />
  );
};

export default AdminRoutes;
