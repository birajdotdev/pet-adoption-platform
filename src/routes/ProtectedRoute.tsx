import { useAppSelector } from "@/features/store";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAppSelector((state) => state.auth.user);

  if (!isAuthenticated) {
    <Navigate to="/login" />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
