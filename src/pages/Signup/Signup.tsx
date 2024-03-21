import CustomInput from "@/components/input/CustomInput";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";

type Inputs = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const Signup = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = (data) => console.log(data);

  return (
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
            <Button type="submit">Sign up</Button>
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
  );
};

export default Signup;
