import React, { useState, useEffect } from 'react';

// PetCard component
const PetCard = ({ pet }) => {
  // Function to calculate age in years and months
  const getAgeText = (months) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    return `${years} year${years !== 1 ? 's' : ''} and ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
  };

  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg">
      <img className="w-full" src={pet.image} alt={`Image of ${pet.name}`} />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2">{pet.name}</div>
        <p className="text-gray-700 text-base">{pet.description}</p>
        <p className="text-gray-700 text-base">Age: {getAgeText(pet.age)}</p>
      </div>
    </div>
  );
};

// Testimonial component
const Testimonial = ({ quote, author }) => {
  return (
    <div className="text-center p-4">
      <p className="italic">"{quote}"</p>
      <p className="font-bold mt-2">{author}</p>
    </div>
  );
};



// BottomSection component
const BottomSection = () => {
  const testimonials = [
    { quote: 'We found our best friend here!', author: 'Jane Doe' },
    { quote: 'The adoption process was so easy and supportive.', author: 'John Smith' },
  ];

  return (
    <div className="bg-gray-100">
    
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold text-center mb-4">Happy Adopters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((testimonial) => (
            <Testimonial key={testimonial.author} quote={testimonial.quote} author={testimonial.author} />
          ))}
        </div>
      </div>
    </div>
  );
};

// Home component
const Home = () => {
  const [petsData, setPetsData] = useState([]);

  useEffect(() => {
    // Function to fetch dog images from The Dog API
    const fetchDogImages = async () => {
      try {
        const response = await fetch('https://api.thedogapi.com/v1/images/search?limit=6&order=RANDOM', {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'live_9rhnu6J8mCJmsN9SdEdEJgEBAWvEBqdy06BxoGqc2iWcU3eDdrfbnJJ7PrKpEfyu' 
          }
        });
        const data = await response.json();
    
        const formattedData = data.map((item, index) => ({
          id: index,
          name: `Dog ${index + 1}`,
          image: item.url,
          description: 'Click to see more',
          age: 'Various ages' // You can add age logic based on your requirements
        }));
        setPetsData(formattedData);
      } catch (error) {
        console.error('Error fetching dog images:', error);
      }
    };

    fetchDogImages();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold text-center mb-4">Find Your Perfect Pet</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {petsData.map(pet => (
          <PetCard key={pet.id} pet={pet} />
        ))}
      </div>
      <BottomSection />
    </div>
  );
};

export default Home;
