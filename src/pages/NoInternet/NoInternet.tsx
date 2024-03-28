import NoInternetIllustration from "@/assets/Illustrations/NoInternetIllustration";
import CustomButton from "@/components/Buttons/CustomButton";

const NoInternet = () => {
  return (
    <div className="flex justify-center items-center w-full h-screen bg-[#E9EBED]">
      <div className="flex flex-col items-center gap-[45px]">
        <h1 className="text-3xl font-semibold">No Internet Connection!</h1>
        <NoInternetIllustration />
        <CustomButton
          text="Try Again"
          onClick={() => window.location.reload()}
          className="w-fit"
        />
      </div>
    </div>
  );
};

export default NoInternet;
