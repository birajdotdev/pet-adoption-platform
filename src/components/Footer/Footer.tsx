

const Footer = () => {
  return (
    <footer className="bg-purple-900 text-white py-8 p-[40px] m-[75px] rounded-3xl">
      <div className="container mx-auto flex flex-wrap justify-between">
        <div className="flex mb-1 mt-2 cursor-pointer">
          <h3 className="text-lg font-bold mr-4">About</h3>
          <ul className="flex">
            <li className="mr-4">Adopt</li>
            <li className="mr-4">Donate</li>
            <li className="mr-4">Gallery</li>
            <li>Team</li>
          </ul>
        </div>

        <div className="flex flex-col mb-4">
          <h3 className="text-lg font-semibold mb-2">
            Subscribe to stay tuned for news and latest updates <br /> Let's do
            it!
          </h3>
          <div className="flex gap-5">
            <input
              type="email"
              className="bg-gray-200 text-black rounded-full focus:outline-none placeholder:text-xl"
            />
            <button className="bg-white hover:bg-[#EEA8FF] text-black px-4 py-2 rounded-full">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <hr className="border-white border-t-10 my-8 text-white" />

      <div className="container mx-auto flex flex-wrap justify-between">
        <div className="mb-4 cursor-pointer">
          <ul className="flex">
            <li className="mr-4">Privacy Policy</li>
            <li className="mr-4">Terms of Use</li>
            <li className="mr-4">Sales and Refunds</li>
            <li className="mr-4">Legal</li>
            <li className="mr-4">Site Map</li>
          </ul>
        </div>

        <div className="text-sm">
          <p>@2024 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
