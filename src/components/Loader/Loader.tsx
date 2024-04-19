import { TailSpin } from "react-loader-spinner";

const Loader = () => {
  return (
    <div className="flex w-full h-screen items-center justify-center">
      <TailSpin />
    </div>
  );
};

export default Loader;
