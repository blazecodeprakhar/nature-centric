
const trees = [
  "Mango", "Banana", "Guava", "Jackfruit", "Coconut", 
  "Cashew", "Jamun (Indian Blackberry)", "Neem", "Bamboo", 
  "Almond", "Ayurvedic Trees", "Peepal", "Turmeric"
];

const Flora = () => {
  return (
    <section className="py-20 bg-nature-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-playfair">
            Bringing the World's Flora to Your Slice of Paradise
          </h2>
          <p className="text-lg text-gray-600 mb-10">
            Explore a rich collection of trees at Sukoon River Edge, thriving in fertile 
            soil and a soothing climate:
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {trees.map((tree, index) => (
              <span 
                key={index} 
                className="px-4 py-2 bg-nature-100 text-nature-700 rounded-full transition-all duration-300 hover:bg-nature-200 hover:shadow-md hover:scale-105 cursor-pointer"
              >
                {tree}
              </span>
            ))}
            <span className="px-4 py-2 bg-nature-100 text-nature-700 rounded-full transition-all duration-300 hover:bg-nature-200 hover:shadow-md hover:scale-105 cursor-pointer">
              ...and many more
            </span>
          </div>
          
          <p className="text-lg text-gray-600">
            Immerse yourself in lush greenery, where every tree adds beauty, shade, 
            and life to your farmland. A place where nature isn't just around you — 
            it's within reach, every single day.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Flora;
