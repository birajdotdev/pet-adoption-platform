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

const Signup = () => {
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
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <CustomInput label="Name" placeholder="Enter your name" />
            <CustomInput
              label="Email"
              placeholder="Enter your email"
              type="email"
            />
            <CustomInput
              label="Password"
              placeholder="Create your password"
              type="password"
            />
            <CustomInput
              label="Confirm Password"
              placeholder="Confirm your password"
              type="password"
            />
            <Button type="submit">Login</Button>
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
