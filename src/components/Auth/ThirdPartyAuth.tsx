import authService from "@/appwrite/auth";
import CustomButton from "../Buttons/CustomButton";
import GoogleIcon from "@/assets/Icons/GoogleIcon";
import MicrosoftIcon from "@/assets/Icons/MicrosoftIcon";
import GithubIcon from "@/assets/Icons/GithubIcon";

const ThirdPartyAuth = () => {
  const handleGoogleLogin = async () => {
    try {
      await authService.loginWithGoogle();
    } catch (error) {
      console.log(error);
    }
  };

  const handleMicrosoftLogin = async () => {
    try {
      await authService.loginWithMicrosoft();
    } catch (error) {
      console.log(error);
    }
  };

  const handelGithubLogin = async () => {
    try {
      await authService.loginWithGithub();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <div className="flex items-center gap-1 mx-[auto]">
        <hr className="border-black w-11" />
        <div>Or Login with</div>
        <hr className="border-black w-11" />
      </div>
      <div className="flex gap-2">
        <CustomButton
          text="Google"
          icon={<GoogleIcon height="20" width="20" />}
          onClick={handleGoogleLogin}
        />
        <CustomButton
          text="Microsoft"
          className="w-full"
          icon={<MicrosoftIcon height="20" width="20" />}
          onClick={handleMicrosoftLogin}
        />
        <CustomButton
          text="Github"
          className="w-full"
          icon={<GithubIcon height="20" width="20" />}
          onClick={handelGithubLogin}
        />
      </div>
    </>
  );
};

export default ThirdPartyAuth;
