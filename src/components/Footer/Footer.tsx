import service from "@/appwrite/config";
import { useAppSelector } from "@/features/store";
import sendWelcomeEmails from "@/hooks/emailService";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import logo from "../../assets/img/footerLogo.png";
import CustomButton from "../Buttons/CustomButton";

const createSubscriber = async (email: string) => {
  await service.createSubscriber({ email });
};

const Footer = () => {
  const [email, setEmail] = useState("");
   
  const user = useAppSelector((state) => state.auth.user);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleEmailChange = (e: any) => {
    setEmail(e.target.value);
  };

  const { mutate: subscribeMn, isPending } = useMutation({
    mutationFn: createSubscriber,
    onSuccess: () => {
      setEmail("");
      toast.success("Subscribed successfully");
    },
    onError: (error) => {
      toast.error("Failed to subscribe");
      console.log(error);
    },
  });

  const handleSubscribe = async () => {
    if (!emailRegex.test(email)) {
      toast.error("Invalid email address");
      return;
    }
    subscribeMn(email);
  };
  const handleClick = async () => {
    try {
      if (user !== null) {
        await sendWelcomeEmails({
          email,
          firstName: user.name,
          product: "Pet Adoption Platform",
        });
      } else {
        await sendWelcomeEmails({
          email,
          firstName: "User",
          product: "Pet Adoption Platform",
        });
      }
    } catch (error) {
      console.error("Error sending emails:", error);
      alert("Failed to send emails. Please check the console for details.");
    }
  };

  return (
    <footer className="bg-violet text-white py-8 p-[40px] my-14 rounded-3xl">
      <div className="container mx-auto flex flex-wrap justify-between">
        <div className="flex flex-col gap-3 mb-1 mt-2 cursor-pointer">
          <div>
            <img className="w-auto h-[35px]" src={logo} alt="logo" />
          </div>
          <ul className="flex gap-5">
            <Link to="/">
              <li className="cursor-pointer">Home</li>
            </Link>
            <Link to="/find-a-pet">
              <li className="cursor-pointer">Pets</li>
            </Link>
            <Link to="/adoption-process">
              <li className="cursor-pointer">Adopt</li>
            </Link>
            <Link to="/about-us">
              <li className="cursor-pointer">About</li>
            </Link>
            <Link to="/contact">
              <li className="cursor-pointer">Contact</li>
            </Link>
          </ul>
        </div>
        <div className="flex flex-col mb-4">
          <h3 className="text-sm font-normal mb-2">
            Subscribe to stay tuned for news and latest updates <br /> Let's do
            it!
          </h3>
          <div className="flex gap-5">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              className="px-5 bg-gray-200 w-full text-black rounded-full focus:outline-none"
            />
            <CustomButton
              text="Subscribe"
              className="bg-white hover:bg-[#EEA8FF] w-full max-w-24 text-black px-4 py-2 rounded-full"
              onClick={() => {
                handleSubscribe();
                handleClick();
              }}
              isLoading={isPending}
            />
          </div>
        </div>
      </div>

      <hr className="border-white border-t-10 my-8 text-white" />

      <div className="container mx-auto flex flex-wrap justify-between">
        <div>
          <ul className="flex">
            <li className="mr-4 cursor-pointer">Privacy Policy</li>
            <li className="mr-4 cursor-pointer">Terms of Use</li>
            <li className="mr-4 cursor-pointer">Sales and Refunds</li>
            <li className="mr-4 cursor-pointer">Legal</li>
            <li className="mr-4 cursor-pointer">Site Map</li>
          </ul>
        </div>

        <div className="text-sm">
          <p>@2024 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
function UserAppSelector(arg0: (state: any) => any) {
  throw new Error("Function not implemented.");
}

