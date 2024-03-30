import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import CustomInput from "@/components/Input/CustomInput";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  loginSchema,
  loginSchemaInterface,
} from "@/types/FormSchema/authSchema/loginSchema";
import authService from "@/appwrite/auth";
import CustomButton from "@/components/Buttons/CustomButton";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ThirdPartyAuth from "@/components/Auth/ThirdPartyAuth";
// import { useDispatch } from "react-redux";
// import { login } from "@/features/slices/authSlice";

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<loginSchemaInterface>({
    resolver: yupResolver(loginSchema),
  });

  const navigate = useNavigate();

  // const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);

  const onSubmit: SubmitHandler<loginSchemaInterface> = async (data) => {
    setIsLoading(true);
    try {
      const response = await authService.login(data);
      if (response) {
        // const { $id, name, email, labels } = await authService.getCurrentUser();
        // const role = labels.includes("admin") ? "admin" : "user";
        // const data = { $id, name, email, role };
        // dispatch(login(data));
        // localStorage.setItem("user", JSON.stringify(data));

        toast.success("Login successfully");
        reset();
        setTimeout(() => navigate("/"), 2000);
      }
    } catch (error: any) {
      if (error.code === 401) {
        toast.error("Invalid email or password");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <ToastContainer
        closeOnClick={true}
        pauseOnHover={true}
        autoClose={2000}
      />
      <div className="bg-slate-900 w-full h-screen flex justify-center items-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Enter your credentials to access the dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-5">
            <form
              className="flex flex-col gap-5"
              onSubmit={handleSubmit(onSubmit)}
            >
              <CustomInput
                label="Email"
                placeholder="Enter your email"
                name="email"
                register={register}
                required
                errors={errors}
              />
              <CustomInput
                label="Password"
                placeholder="Enter your password"
                type="password"
                register={register}
                required
                errors={errors}
                name={"password"}
              />
              <CustomButton type="submit" text="Login" isLoading={isLoading} />
            </form>
            <ThirdPartyAuth />
          </CardContent>
          <CardFooter>
            <p>
              Don't have an account?{" "}
              <Link to="/signup" className="text-primary">
                <strong className="hover:underline ease-in duration-1000">
                  Sign up
                </strong>
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </>
  );
};

export default Login;
