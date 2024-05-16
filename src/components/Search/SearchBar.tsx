import { useState } from "react";
import SearchIcon from "@/assets/Icons/SearchIcon";

const SearchBar = ({
  className,
  onSearch,
}: {
  className?: string;
  onSearch?: (searchValues: {
    location?: string;
    breed?: string;
    age?: string;
    sex?: string;
  }) => void;
}) => {
  const commonStyle = "border-r-violet border-r-[2px] px-5 py-6 flex w-[150px]";
  const commonInputStyle =
    "border-none outline-none text-center text-xl w-full";

  const [location, setLocation] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");

  const handleSearch = () => {
    const searchValues = {
      location: location.trim() || undefined,
      breed: breed.trim() || undefined,
      age: age.trim() || undefined,
      sex: sex.trim() || undefined,
    };

    onSearch && onSearch(searchValues);
  };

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
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
      </div>
      <div className={`${commonStyle}`}>
        <input
          type="text"
          placeholder="Breed"
          className={commonInputStyle}
          value={breed}
          onChange={(e) => setBreed(e.target.value)}
        />
      </div>
      <div className={`${commonStyle}`}>
        <input
          type="text"
          placeholder="Age"
          className={commonInputStyle}
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
      </div>
      <div className={`${commonStyle} !border-r-0`}>
        <input
          type="text"
          placeholder="Sex"
          className={commonInputStyle}
          value={sex}
          onChange={(e) => setSex(e.target.value)}
        />
      </div>
      <button
        className="bg-violet hover:bg-violet-hover text-white text-xl w-[200px] px-10 transition duration-200 ease-in-out"
        onClick={handleSearch}
      >
        Find a pet
      </button>
    </div>
  );
};

export default SearchBar;
