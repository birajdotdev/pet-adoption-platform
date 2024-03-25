import { useState } from "react";
import "./App.css";
import authService from "./appwrite/auth";

function App() {
  const [user, setUser] = useState("");

  authService.getCurrentUser().then((res) => {
    setUser(res.name);
  });

  return (
    <div className="w-full h-screen marker bg-black flex justify-center items-center">
      <h1 className="text-white text-5xl font-bold">Hello {user}!!</h1>
    </div>
  );
}

export default App;
