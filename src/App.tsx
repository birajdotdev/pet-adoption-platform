import { BrowserRouter } from "react-router-dom";
import "./App.css";
import { useEffect, useState } from "react";
import NoInternet from "./pages/NoInternet/NoInternet";
import CustomRoutes from "./routes/CustomRoutes";
import { Dialog } from "@radix-ui/react-dialog";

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
        <Dialog>
          <BrowserRouter>
            <CustomRoutes />
          </BrowserRouter>
        </Dialog>
      ) : (
        <NoInternet />
      )}
    </>
  );
}

export default App;
