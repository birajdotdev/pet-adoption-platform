function AdoptionProcess() {
  return (
    <div className="text-center">
      <h1 className="text-4xl text-purple-900 font-bold pt-10 pb-10">ADOPTION PROCESS</h1>

      <div className="font-family: Arial, sans-serif bg-purple-200 p-20">
        <h1 className="text-4xl text-purple-900 font-bold">Looking to adopt a furry friend?</h1>
        <p className="text-2xl font-serif" >You landed in the right place! Check our 'how to adopt' section.</p>
      </div>

      <div className="p-10 mr-5">
        <h2 className="text-5xl text-purple-900  mb-10 font-bold">HOW TO START ADOPTING?</h2>
        <div className="flex items-center mb-40">
          <img src="src/assets/image/puppy.jpg" className="w-900 mr-5 ml-20 mt-10 rounded-full object-cover" alt="Puppy" />
          <div>
          <h1 className="text-purple-900 text-6xl font-bold mb-5">STEP 1</h1>
            <h3 className="text-purple-900 text-4xl font-bold mb-5">Find a dog or a puppy online</h3>
            <p className="text-gray-600 text-2xl font-serif">Choose the dog you want to adopt <br/>and check the details such as age, sex,<br/> breed, and who the dog may live with.</p>
            <button className="bg-purple-700 text-white border-none px-4 py-2 mt-5 hover:bg-purple-900 transition duration-300 ease-in-out">Find a Dog</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdoptionProcess;

