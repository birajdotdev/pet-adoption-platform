const CustomButton = ({
  text,
  type,
  className,
}: {
  text: string;
  type?: "button" | "submit" | "reset";
  className?: string;
}) => {
  return (
    <button
      type={type || "button"}
      className={`${className} bg-violet text-white px-4 py-3 rounded-lg hover:bg-[#31135ee5] transition-colors ease-in duration-200`}
    >
      {text}
    </button>
  );
};

export default CustomButton;
