import "./App.css";
import authService from "./appwrite/auth";
import { useQuery } from "@tanstack/react-query";

function App() {
  const { data } = useQuery({
    queryKey: ["user"],
    queryFn: () => authService.getCurrentUser(),
    refetchOnWindowFocus: true,
    retry: false,
  });

  return (
    <div className="w-full h-screen marker bg-black flex justify-center items-center">
      <h1 className="text-white text-5xl font-bold">Hello {data.name}!!</h1>
    </div>
  );
}

export default App;
