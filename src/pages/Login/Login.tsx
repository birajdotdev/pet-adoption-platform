import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CustomInput from "@/components/input/CustomInput";
import { yupResolver } from "@hookform/resolvers/yup";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  loginSchema,
  loginSchemaInterface,
} from "@/types/FormSchema/authSchema/loginSchema";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<loginSchemaInterface>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit: SubmitHandler<loginSchemaInterface> = (data) =>
    console.log(data);
  return (
    <div className="bg-slate-900 w-full h-screen flex justify-center items-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>
            Enter your credentials to access the dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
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
            <Button type="submit">Login</Button>
          </form>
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
  );
};

export default Login;
