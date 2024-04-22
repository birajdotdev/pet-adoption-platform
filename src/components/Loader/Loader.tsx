import { TailSpin } from "react-loader-spinner";

const Loader = () => {
  return (
    <div className="flex w-full h-screen items-center justify-center">
      <TailSpin color="#31135E"/>
    </div>
  );
};

export default Loader;
