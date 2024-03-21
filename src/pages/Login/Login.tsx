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
// import CustomInput from "@/components/input/CustomInput";

const Login = () => {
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
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            {/* <CustomInput
              label="Email"
              placeholder="Enter your email"
              id="email"
            />
            <CustomInput
              label="Password"
              placeholder="Enter your password"
              id="password"
              type="password"
            /> */}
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
