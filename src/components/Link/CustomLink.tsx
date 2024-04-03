import { Link } from "react-router-dom";

const CustomLink = ({ text, to }: { text: string; to: string }) => {
  return (
    <Link to={to}>
      <h1 className="text-purple text-[1.5rem] font-bold hover:underline transition-all ease-in-out duration-300 w-fit">
        {text}
      </h1>
    </Link>
  );
};

export default CustomLink;
