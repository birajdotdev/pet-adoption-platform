import dogicon from "../../assets/image/dogicon.png";
import loactionIcon from "../../assets/image/location.png";
import dogicon1 from "../../assets/image/birthday.png";
import dogicon2 from "../../assets/image/home.png";
import dogicon3 from "../../assets/image/dogsex.png";
import dogicon4 from "../../assets/image/paw.png";

const PetDetails = () => {
  return (
    <div className="bg-purple-300 p-8 rounded-2xl mt-5">
      <div className="text-black text-5xl font-bold mb-9">
        <p>About Roger</p>
      </div>
      <div className="mb-8 bg-purple-400 rounded-xl flex gap-1">
        <div className="px-10 py-10">
          <img src={dogicon} alt="Breed" className="w-20 h-16 mr-2 inline" />
        </div>
        <div className="py-5">
          <p className="text-black font-bold text-3xl">Breed</p>
          <p className="text-black text-xl font-bold">Golden Retriever</p>
        </div>
      </div>
      <div className="mb-8 bg-purple-400 rounded-xl flex gap-4">
        <div className="px-10 py-10">
          <img
            src={loactionIcon}
            alt="Location"
            className="w-16 h-16 mr-2 inline"
          />
        </div>
        <div className="py-5">
          <p className="text-black font-bold text-3xl">Location</p>
          <p className="text-black text-xl font-bold">London</p>
        </div>
      </div>
      <div className="mb-8 bg-purple-400 rounded-xl flex gap-1">
        <div className="px-10 py-10">
          <img
            src={dogicon4}
            alt="Reference ID"
            className="w-20 h-16 mr-2 inline"
          />
        </div>
        <div className="py-5">
          <p className="text-black font-bold text-3xl">Reference Id</p>
          <p className="text-black text-xl font-bold">118430</p>
        </div>
      </div>
      <div className="mb-8 bg-purple-400 rounded-xl flex gap-1">
        <div className="px-10 py-10">
          <img src={dogicon3} alt="Sex" className="w-20 h-16 mr-2 inline" />
        </div>
        <div className="py-5">
          <p className="text-black font-bold text-3xl">Sex</p>
          <p className="text-black text-xl font-bold">Male</p>
        </div>
      </div>
      <div className="mb-8 bg-purple-400 rounded-xl flex gap-1">
        <div className="px-10 py-10">
          <img
            src={dogicon2}
            alt="May live with"
            className="w-20 h-16 mr-2 inline"
          />
        </div>
        <div className="py-5">
          <p className="text-black font-bold text-3xl">May Live With</p>
          <p className="text-black text-xl font-bold">
            Roger likes children and is good friends with cats.
          </p>
        </div>
      </div>
      <div className="mb-8 bg-purple-400 rounded-xl flex gap-1">
        <div className="px-10 py-10">
          <img src={dogicon1} alt="Age" className="w-20 h-16 mr-2 inline" />
        </div>
        <div className="py-5">
          <p className="text-black font-bold text-3xl">Age</p>
          <p className="text-black text-xl font-bold">Age: 5 years old</p>
        </div>
      </div>
    </div>
  );
};

export default PetDetails;
