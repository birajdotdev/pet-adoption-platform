import { useEffect, useState } from "react";
import SearchIcon from "@/assets/Icons/SearchIcon";
import { useNavigate } from "react-router-dom";

interface SearchValues {
  location?: string;
  breed?: string;
  age?: string;
  sex?: string;
}

interface SearchBarProps {
  className?: string;
  onSearch?: (searchValues: SearchValues) => void;
  values?: SearchValues;
}

const SearchBar = ({ className, onSearch, values }: SearchBarProps) => {
  const navigate = useNavigate();

  const commonStyle = "border-r-violet border-r-[2px] px-5 py-6 flex w-[150px]";
  const commonInputStyle =
    "border-none outline-none text-center text-xl w-full";

  const [location, setLocation] = useState("");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");

  useEffect(() => {
    if (values) {
      setLocation(values.location || "");
      setBreed(values.breed || "");
      setAge(values.age || "");
      setSex(values.sex || "");
    }
  }, [values]);

  const handleSearch = () => {
    const searchValues = {
      location: location.trim(),
      breed: breed.trim(),
      age: age.trim(),
      sex: sex.trim(),
    };

    // Create a new object with only the keys that have non-empty values
    const nonEmptySearchValues = Object.fromEntries(
      Object.entries(searchValues).filter(([_, value]) => value !== "")
    );

    // Construct the query string
    const queryString = new URLSearchParams(nonEmptySearchValues).toString();

    // Navigate to the "Find Pets" page with the search parameters
    navigate(`/find-a-pet?${queryString}`);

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
