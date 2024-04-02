import SearchIcon from "@/assets/Icons/SearchIcon";

const SearchBar = ({ className }: { className?: string }) => {
  const commonStyle = "border-r-violet border-r-[2px] px-5 py-6 flex w-[150px]";

  const commonInputStyle =
    "border-none outline-none text-center text-xl w-full";

  return (
    <div
      className={`${className} flex bg-white rounded-full overflow-hidden w-fit shadow-md`}
    >
      <div className={`${commonStyle} gap-5 items-center !w-[200px]`}>
        <SearchIcon color="#31135E" height="35" width="35" />
        <input
          type="text"
          placeholder="Location"
          className={`${commonInputStyle} !text-left`}
        />
      </div>
      <div className={`${commonStyle}`}>
        <input type="text" placeholder="Breed" className={commonInputStyle} />
      </div>
      <div className={`${commonStyle}`}>
        <input type="text" placeholder="Age" className={commonInputStyle} />
      </div>
      <div className={`${commonStyle} !border-r-0`}>
        <input type="text" placeholder="Size" className={commonInputStyle} />
      </div>
      <button className="bg-violet hover:bg-violet-hover text-white text-xl w-[200px] px-10 transition duration-200 ease-in-out">
        Find a pet
      </button>
    </div>
  );
};

export default SearchBar;
