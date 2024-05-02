import { TailSpin } from "react-loader-spinner";

const Loader = ({ className }: { className?: string }) => {
  return (
    <div
      className={`${className} flex w-full h-screen items-center justify-center`}
    >
      <TailSpin />
    </div>
  );
};

export default Loader;
