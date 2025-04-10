
const birds = [
  "Peacocks", "Kingfishers", "Parakeets", "Bulbuls", 
  "Drongos", "Mynas", "Sunbirds"
];

const Birds = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-1/2">
            <img 
              src="/lovable-uploads/birds.png" 
              alt="Bird watching" 
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
          </div>
          
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-playfair">
              A Paradise for Bird Enthusiasts
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Our farmland is a haven for bird enthusiasts, featuring:
            </p>
            
            <div className="flex flex-wrap gap-3 mb-8">
              {birds.map((bird, index) => (
                <span 
                  key={index} 
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full transition-all duration-300 hover:bg-gray-200 hover:text-gray-900 hover:shadow-md hover:scale-105 cursor-pointer"
                >
                  {bird}
                </span>
              ))}
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full transition-all duration-300 hover:bg-gray-200 hover:text-gray-900 hover:shadow-md hover:scale-105 cursor-pointer">
                and more...
              </span>
            </div>
            
            <p className="text-lg text-gray-600">
              Enjoy birdwatching and photography in the serene environment of Sukoon River Edge. 
              Witness the vibrant colors and melodious songs of these beautiful birds as they 
              create a symphony in the sky.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Birds;
