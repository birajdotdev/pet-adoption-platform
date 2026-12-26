import CustomButton from "../Buttons/CustomButton";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/img/header_logo.png";
import { SignInButton, SignUpButton, UserButton, useUser } from "@clerk/react";
import { isAdminEmail, isAdminRole } from "@/lib/adminAccess";

const className = ({
  isActive,
  isPending,
}: {
  isActive: boolean;
  isPending: boolean;
}) =>
  isActive
    ? "border-b-[3px] border-purple font-bold"
    : isPending
      ? "opacity-50"
      : "hover:text-purple-hover";

const Navbar = ({ isScrolling }: { isScrolling: boolean }) => {
  const { isSignedIn, user } = useUser();
  const isAdmin =
    isAdminRole(user?.publicMetadata.role) ||
    isAdminEmail(user?.primaryEmailAddress?.emailAddress);

  return (
    <div
      className={`bg-white ${
        isScrolling && "shadow-sm"
      } h-20 sticky top-0 left-0 z-20 flex justify-center`}
    >
      <div className="grid grid-cols-[14rem_1fr_14rem] items-center px-10 w-full max-w-(--breakpoint-xl) h-full">
        <div className="justify-self-start">
          <Link to="/">
            <img src={logo} alt="logo" className="h-12" />
          </Link>
        </div>
        <div className="flex justify-center gap-8 text-lg font-semibold text-purple">
          <NavLink to="/" className={className}>
            <div>Home</div>
          </NavLink>
          <NavLink to="/find-a-pet" className={className}>
            <div>Find a Pet</div>
          </NavLink>
          <NavLink to="/adoption-process" className={className}>
            <div>Adoption Process</div>
          </NavLink>
          <NavLink to="/donate-pet-form" className={className}>
            <div>Donate a Pet</div>
          </NavLink>
          <NavLink to="/about-us" className={className}>
            <div>About Us</div>
          </NavLink>
          <NavLink to="/contact" className={className}>
            <div>Contact</div>
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={className}>
              <div>Admin</div>
            </NavLink>
          )}
        </div>
        <div className="flex w-56 justify-end justify-self-end">
          {!isSignedIn ? (
            <div className="flex gap-4">
              <SignInButton mode="modal">
                <CustomButton
                  text="Log in"
                  className="rounded-full text-violet text-md font-semibold"
                  variant="ghost"
                />
              </SignInButton>
              <SignUpButton mode="modal">
                <CustomButton
                  text="Signup"
                  className="rounded-full w-28 bg-violet hover:bg-violet-hover text-md font-semibold"
                />
              </SignUpButton>
            </div>
          ) : (
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "h-10 w-10",
                },
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
