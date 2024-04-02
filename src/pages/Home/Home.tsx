import img from "../../assets/img/hero2.png";
import hugimage from "../../assets/img/hug.png";
import hug1 from "../../assets/img/doggy1.jpg";
import hug2 from "../../assets/img/doggy2.jpg";
import hug3 from "../../assets/img/doggy.jpg";
import client from "../../assets/img/dog-women.png";
import { Link } from "react-router-dom";
import PetCard from "@/components/Card/PetCard";
import dog1 from "../../assets/img/pet1.jpg";
import dog2 from "../../assets/img/pet3.jpg";
import dog3 from "../../assets/img/pet2.jpg";
import SearchBar from "@/components/Search/SearchBar";
import CustomButton from "@/components/Buttons/CustomButton";

const pets = [
  {
    id: "01",
    img: dog1,
    name: "Doggy",
    age: "2",
    views: "200",
  },
  {
    id: "02",
    img: dog2,
    name: "Buddy",
    age: "3",
    views: "150",
  },
  {
    id: "03",
    img: dog3,
    name: "Max",
    age: "4",
    views: "180",
  },
];

const Home = () => {
  return (
    <div className="flex flex-col gap-14">
      <div className="rounded-3xl overflow-hidden relative">
        <div className="flex justify-between items-center bg-[#EEA8FF] px-[100px] pt-10 pb-20">
          <div className="text-white flex flex-col gap-20 w-[51%]">
            <h1 className="text-[44px] leading-[50px] font-medium uppercase">
              Find The Perfect Furry Friend For You!
            </h1>
            <p className="text-xl font-medium">
              Discover your perfect furry companion and experience the joy of
              adoption.
            </p>
          </div>
          <div className="w-[400px] h-[400px] bg-gradient-to-bl from-[#BC85EF] via-[#F379A8] to-[#EEBEA2] rounded-full flex justify-center">
            <img
              className="h-full w-auto object-cover"
              src={img}
              alt="picture of a dog"
              loading="lazy"
            />
          </div>
        </div>
        <SearchBar className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[10.5rem] z-10" />
        <div className="bg-slate-100 flex flex-col gap-10 w-[50] px-[100px] pt-[100px] pb-[50px]">
          <div className="flex">
            <div className="w-2/3">
              <h1 className=" text-3xl font-bold text-slate-700">
                Find Your Favorite Pet
              </h1>
              <hr className="border-pink border-[2px] w-20 mt-2 mb-5" />
              <p className="text-[2.8rem] leading-tight font-bold">
                2k+ Pets Available For Adoption Near You
              </p>
            </div>
            <div className="flex flex-col justify-end items-end flex-1">
              <Link to="/find-a-pet">
                <h1 className="text-purple text-[1.5rem] font-bold">
                  {"See More >"}
                </h1>
              </Link>
            </div>
          </div>
          <div className="flex justify-between">
            {pets.map((pet) => (
              <PetCard
                key={pet.id}
                id={pet.id}
                img={pet.img}
                name={pet.name}
                age={pet.age}
                views={pet.views}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center bg-[#EEA8FF] gap-20 pr-[80px] pl-[20px] py-[10px] h-fit rounded-3xl ">
        <div className="">
          <img
            className="h-[300px] w-[900px] object-contain"
            src={hugimage}
            alt="picture of hug "
            loading="lazy"
          />
        </div>
        <div className="flex flex-col gap-10 font-medium">
          <p className="text-white text-[1.3rem]">
            Ready to find your perfect canine companion? Our
            <span className="text-slate-700"> "Meet Our furry friend" </span>
            visit option is designed just for you.
          </p>
          <CustomButton
            text="Book a visit"
            className="bg-lightBlue hover:bg-lightBlue-hover text-slate-700 w-fit rounded-full text-xl px-10 py-6"
          />
        </div>
      </div>
      <div className="flex justify-between">
        <div className="flex w-fit gap-5">
          <img
            className="h-[420px] w-[300px] object-cover object-center rounded-3xl"
            src={hug1}
            alt="hugging"
            loading="lazy"
          />
          <div className="flex flex-col justify-between">
            <img className="w-[300px] rounded-3xl" src={hug2} alt="hugging" />
            <img
              className="w-[300px] rounded-3xl border"
              src={hug3}
              alt="hugging"
              loading="lazy"
            />
          </div>
        </div>
        <div className="w-[40%] flex flex-col justify-between">
          <div>
            <hr className="border-pink border-[2px] w-28 mb-3" />
            <h1 className="text-[2.5rem] w-[300px] leading-snug font-bold">
              Planning to adopt a pet?
            </h1>
          </div>
          <p className="text-[1.8rem] font-medium leading-tight ">
            Dogs are the best friend everyone wishes to have. The whole process
            of adopting can seem difficult or overwhelming but we are here to
            help.
          </p>
          <Link to="/find-a-pet">
            <h1 className="text-purple text-[1.5rem] font-bold">
              {"How it works? >"}
            </h1>
          </Link>
        </div>
      </div>
      <div className="flex justify-between bg-[#F6F5F5] px-[80px] py-[50px] rounded-3xl">
        <div className="w-[430px] flex flex-col justify-between">
          <div>
            <hr className="border-pink border-[2px] w-28 mb-3" />
            <h1 className="text-[2.5rem] leading-snug font-bold">
              What our clients say
            </h1>
          </div>
          <p className="text-[1.6rem] font-medium leading-tight italic">
            "I Found Kira On Pawsome And Adopting Her From Them Was One Of The
            Best Choice I Ever Made!"
          </p>
          <div>
            <h2 className="text-2xl font-bold">Micheal Atkins </h2>
            <p className="text-xl text-slate-700 font-medium">
              Primary Teacher
            </p>
          </div>
        </div>
        <div className="w-fit">
          <img
            className="h-[330px] w-[500px] object-cover rounded-3xl"
            src={client}
            alt="client image"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
