function AdoptionProcess() {
  return (
    <div className="text-center">
      <h1 className="text-4xl text-purple-900 font-bold pt-10 pb-10">ADOPTION PROCESS</h1>

      <div className="font-family: Arial, sans-serif bg-purple-200 p-20">
        <h1 className="text-4xl text-purple-900 font-bold">Looking to adopt a furry friend?</h1>
        <p className="text-2xl font-serif">You landed in the right place! Check our 'how to adopt' section.</p>
      </div>

      <div className="p-10">
        <h2 className="text-5xl text-purple-900 mb-10 font-bold">HOW TO START ADOPTING?</h2>
      </div>

      <div className="flex items-center mb-20">
        <img src="src/assets/image/puppy.jpg" className="w-72 h-72 mr-5 ml-20 rounded-full object-cover" alt="Puppy" />
        <div>
          <h1 className="text-purple-900 text-4xl font-bold mb-5">STEP 1</h1>
          <h3 className="text-purple-900 text-3xl font-bold mb-5">Find a dog or a puppy online</h3>
          <p className="text-gray-600 text-xl font-serif">Choose the dog you want to adopt and check the details such as age, sex, breed, and who the dog may live with.</p>
          <button className="bg-purple-700 text-white border-none px-4 py-2 mt-5  hover:bg-purple-900 transition duration-300 ease-in-out">Find a Dog</button>
        </div>
      </div>

      <div className="flex items-center mb-20">
        <img src="src/assets/image/application.jpg" className="w-72 h-72 mr-5 ml-20 rounded-full object-cover" alt="Application Form" />
        <div>
          <h1 className="text-purple-900 text-4xl font-bold mb-5">STEP 2</h1>
          <h3 className="text-purple-900 text-3xl font-bold mb-5">Application Form</h3>
          <p className="text-gray-600 text-xl font-serif">Fill out the application form and contact the center about the dog you'd like to be rehomed and arrange a visit.</p>
        </div>
      </div>

      <div className="flex items-center mb-20">
        <img src="src/assets/image/3.jpg" className="w-72 h-72 mr-5 ml-20 rounded-full object-cover" alt="Get to know your chosen one" />
        <div>
          <h1 className="text-purple-900 text-4xl font-bold mb-5">STEP 3</h1>
          <h3 className="text-purple-900 text-3xl font-bold mb-5">Get to know your chosen one!</h3>
          <p className="text-gray-600 text-xl font-serif">If everyone agrees the dog you've chosen is the right fit, it's time to get to know each other!</p>
        </div>
      </div>

      <div className="flex items-center mb-20">
        <img src="src/assets/image/4.jpg" className="w-72 h-72 mr-5 ml-20 rounded-full object-cover" alt="Collect your new dog" />
        <div>
          <h1 className="text-purple-900 text-4xl font-bold mb-5">STEP 4</h1>
          <h3 className="text-purple-900 text-3xl font-bold mb-5">Collect your new dog!</h3>
          <p className="text-gray-600 text-xl font-serif">When everyone is happy, your newest family member will be signed over!</p>
        </div>
      </div>

    </div>
  );
}

export default AdoptionProcess;


