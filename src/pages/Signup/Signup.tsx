import CustomInput from "@/components/Input/CustomInput";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  signupSchema,
  signupSchemaInterface,
} from "@/types/FormSchema/authSchema/signupSchema";
import authService from "@/appwrite/auth";
import { ToastContainer, toast } from "react-toastify";
import { useState } from "react";
import CustomButton from "@/components/Buttons/CustomButton";

const Signup = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<signupSchemaInterface>({
    resolver: yupResolver(signupSchema),
  });

  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const onSubmit: SubmitHandler<signupSchemaInterface> = async (data) => {
    setIsLoading(true);
    try {
      const response = await authService.createAccount(data);
      if (response) {
        toast.success("Account created successfully");
        reset();
        setTimeout(() => navigate("/"), 2000);
      }
    } catch (error: any) {
      toast.error(error.message);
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
            <CardTitle>Create Your Account</CardTitle>
            <CardDescription>Signup and start you journey here</CardDescription>
          </CardHeader>
          <CardContent>
            <form
              className="flex flex-col gap-5"
              onSubmit={handleSubmit(onSubmit)}
            >
              <CustomInput
                label="Name"
                placeholder="Enter your name"
                name="name"
                register={register}
                required
                errors={errors}
              />
              <CustomInput
                label="Email"
                placeholder="Enter your email"
                type="email"
                name="email"
                register={register}
                required
                errors={errors}
              />
              <CustomInput
                label="Password"
                placeholder="Create your password"
                type="password"
                name="password"
                register={register}
                required
                errors={errors}
              />
              <CustomInput
                label="Confirm Password"
                placeholder="Confirm your password"
                type="password"
                name="confirmPassword"
                register={register}
                required
                errors={errors}
              />
              <CustomButton
                text="Sign Up"
                type="submit"
                isLoading={isLoading}
              />
            </form>
          </CardContent>
          <CardFooter>
            <p>
              Already have an account?{" "}
              <Link to="/login" className="text-primary">
                <strong className="hover:underline ease-in duration-1000">
                  Login
                </strong>
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </>
  );
};

export default Signup;
