const LocationMap = () => {
  return (
    <div className="w-full py-20 bg-gradient-to-b from-nature-50 to-green-50">
      <div className="container mx-auto px-4">
        <div className="w-full">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-playfair text-center">
            Where you'll be
          </h2>
          <div className="max-w-4xl mx-auto rounded-lg overflow-hidden shadow-lg">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.693637989372!2d73.2679939!3d18.452214099999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be817f3039bcc87%3A0xe61f0ff113ff6bcf!2sGulwadi%20Farm%20-%20Balhe!5e1!3m2!1sen!2sin!4v1744377996685!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;
