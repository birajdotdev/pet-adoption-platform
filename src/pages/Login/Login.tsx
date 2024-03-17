import authService from "../../appwrite/auth";

const Login = () => {
  const googleAuthHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    authService.loginWithGoogle();
  };
  return (
    <div className="w-full h-screen flex flex-col gap-5 justify-center items-center">
      <h1>Login</h1>
      <button
        className="bg-red-500 text-white rounded px-2 py-1"
        onClick={googleAuthHandler}
      >
        Google
      </button>
    </div>
  );
};

export default Login;
