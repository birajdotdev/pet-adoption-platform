// import authService from "../../appwrite/auth";
import CustomButton from "../../components/Buttons/CustomButton";
import CustomInput from "../../components/Input/CustomInput";

const Login = () => {
  // const googleAuthHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
  //   e.preventDefault();
  //   authService.loginWithGoogle();
  // };
  return (
    <div className="w-full h-screen bg-[#0000005d] flex flex-col gap-5 justify-center items-center">
      <div className="bg-white p-12 flex flex-col shadow-md w-full max-w-lg h-fit rounded-2xl gap-5">
        <h1 className="font-bold text-2xl text-violet text-center">Login</h1>
        <p className="text-center text-purple font-light">
          Your journey begins with a single step. Login to access your account.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="flex flex-col gap-5"
        >
          <CustomInput label="Email" placeholder="Enter your email" />
          <CustomInput
            label="Password"
            placeholder="Enter your password"
            type="password"
          />
          <CustomButton text="Login" type="submit" />
        </form>
      </div>
    </div>
  );
};

export default Login;
