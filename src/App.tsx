import { BrowserRouter } from "react-router-dom";
import "./App.css";
import { useEffect, useState } from "react";
import NoInternet from "./pages/NoInternet/NoInternet";
import CustomRoutes from "./routes/CustomRoutes";
import PetDetails from "./pages/PetDetails/PetDetails";

function App() {

  const [online, setOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <>
      {online ? (
        <BrowserRouter>
          <CustomRoutes />
        </BrowserRouter>
      ) : (
        <NoInternet />
      )}
    </>
  );
}

export default App;
