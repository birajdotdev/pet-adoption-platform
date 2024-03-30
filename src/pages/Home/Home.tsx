import img from "../../assets/img/hero2.png";
import hugimage from "../../assets/img/hug.png";
import hug1 from "../../assets/img/doggy1.jpg";
import hug2 from "../../assets/img/doggy2.jpg";
import hug3 from "../../assets/img/doggy.jpg";
import client from "../../assets/img/client1.jpg";

const Home = () => {
  return (
    <div>
      <div className="rounded-3xl overflow-hidden">
        <div className="flex justify-between items-center bg-[#EEA8FF] p-[100px] ">
          <div className="text-white flex flex-col gap-20 w-[42%]">
            <h1 className="text-5xl font-medium">
              Find The Perfect Furry Friend For You!
            </h1>
            <p className="text-xl font-bold">
              Discover your perfect furry companion and experience the joy of
              adoption
            </p>
          </div>
          <div className="flex justify-center items-center w-[58%]">
            <img
              className="h-[400px] w-auto "
              src={img}
              alt="picture of a dog"
            />
          </div>
        </div>
        <div className="bg-[#dbdcdc] flex justify-between items-center flex-col gap-10 w-[50] ">
          <h1 className=" text-3xl font-bold">Find Your Favourite Pet</h1>
          <p className="text-5xl  font-bold">
            2k+ Dogs Available For Adoption Near You
          </p>
          <div className="flex justify-center items-center w-[50]">
            <h1 className="">See More</h1>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center bg-[#EEA8FF] gap-20 p-[70px] mt-10 rounded-3xl ">
        <div className="w-[90] ">
          <img
            className="h-auto w-auto "
            src={hugimage}
            alt="picture of hug "
          />
        </div>
        <div className="text-3xl font-bold text-white w-[10]">
          <p>
            Ready to find your perfect canine companion? Our <br />
            "Meet Our furry friend" visit option is designed just for you.
          </p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full mt-4">
            Book a Visit
          </button>
        </div>
      </div>
      <div className="flex p-[75px]">
        <div className="w-[65%] flex ">
          <img
            className="h-[420px] w-auto rounded-3xl mr-8 -ml-16"
            src={hug1}
            alt="hugging"
          />
          <div className="flex flex-col">
            <img
              className="h-[200px] w-auto rounded-3xl mb-4"
              src={hug2}
              alt="hugging"
            />
            <img
              className="h-[200px] w-auto rounded-3xl"
              src={hug3}
              alt="hugging"
            />
          </div>
        </div>
        <div className="w-[35%] flex flex-col gap-10">
          <h1 className="text-5xl font-bold">Planning to adopt a pet?</h1>
          <p className="text-2xl">
            Dogs are the best friend everyone wishes to have. The whole process
            of adopting can seem difficult or overwhelming but we are here to
            help.
          </p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full mt-5">
            How it works..
          </button>
        </div>
      </div>
      <div className="flex bg-[#dbdcdc] p-[80px] rounded-3xl mb-2  justify-center space-x-48">
        <div className="w-[50%]">
          <h1 className="font-bold text-5xl mb-16">What our clients say</h1>
          <p className="text-3xl font-serif mb-16">
            "I Found Kira On Pawsome And Adopting Her From Them Was One Of The
            Best Choice I Ever Made!"
          </p>
          <h2 className="mt-8 text-2xl font-bold">Micheal Atkins </h2>
          <p className="text-2xl">Primary Teacher</p>
        </div>

        <div className="w-[50%] flex items-center -mt-5">
          <img
            className="h-[90%] w-[100%] rounded-3xl"
            src={client}
            alt="client image"
          />
        </div>
      </div>

      <div></div>
    </div>
  );
};

export default Home;
