import { useAuth, useClerk } from "@clerk/react";
import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const { openSignIn } = useClerk();
  const location = useLocation();
  const hasOpenedSignIn = useRef(false);
  const redirectUrl = `${location.pathname}${location.search}${location.hash}`;

  useEffect(() => {
    if (!isLoaded || isSignedIn) return;
    if (hasOpenedSignIn.current) return;

    hasOpenedSignIn.current = true;
    openSignIn({
      fallbackRedirectUrl: redirectUrl,
      signUpFallbackRedirectUrl: redirectUrl,
      forceRedirectUrl: redirectUrl,
      signUpForceRedirectUrl: redirectUrl,
    });
  }, [isLoaded, isSignedIn, openSignIn, redirectUrl]);

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Outlet />;
  }

  return null;
};

export default ProtectedRoute;
