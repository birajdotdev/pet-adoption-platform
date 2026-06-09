import { SignIn, useAuth } from "@clerk/react";
import { Navigate, useSearchParams } from "react-router-dom";

const Login = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const [searchParams] = useSearchParams();

  const redirectUrl = searchParams.get("redirect_url") || "/";

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Navigate to={redirectUrl} replace />;
  }

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center py-12">
      <SignIn
        routing="path"
        path="/login"
        fallbackRedirectUrl={redirectUrl}
        signUpFallbackRedirectUrl={redirectUrl}
        forceRedirectUrl={redirectUrl}
        signUpForceRedirectUrl={redirectUrl}
      />
    </div>
  );
};

export default Login;
