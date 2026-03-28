import rrk_logo from "../assets/images/rrk_logo.jpg";

const About = () => {
  return (
    <div className="bg-[#f8f5f0]">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-white text-center py-16">
        <h1 className="text-4xl font-bold">About Our Jewellery</h1>
        <p className="mt-3 text-lg">
          Crafting elegance, tradition & trust since 1990
        </p>
      </div>

      {/* LEGACY SECTION */}
      <div className="p-6 md:p-12 flex flex-col md:flex-row items-center gap-8">
        
        {/* Text */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold mb-4 text-red-600">
            Our Legacy
          </h2>

          <p className="text-gray-700 leading-relaxed">
            Since 1990, we have been delivering premium jewellery crafted with
            love, precision, and tradition. Our journey started with a vision to
            provide timeless designs that reflect elegance and trust.
          </p>

          <p className="mt-4 text-gray-600">
            Over the years, we have built a strong reputation for quality,
            authenticity, and customer satisfaction in the jewellery industry.
          </p>
        </div>

        {/* Image */}
        <img
          src={rrk_logo}
          alt="Legacy"
          className="md:w-1/2 rounded-xl shadow-lg"
        />
      </div>

      {/* VALUES SECTION */}
      <div className="bg-white py-12 px-6">
        <h2 className="text-2xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">

          <div className="p-6 shadow rounded-lg hover:shadow-xl transition">
            <h3 className="font-bold text-lg text-red-500">Premium Quality</h3>
            <p className="text-gray-600 mt-2">
              Finest materials and expert craftsmanship in every piece.
            </p>
          </div>

          <div className="p-6 shadow rounded-lg hover:shadow-xl transition">
            <h3 className="font-bold text-lg text-red-500">Trusted Brand</h3>
            <p className="text-gray-600 mt-2">
              Serving customers with trust and transparency for decades.
            </p>
          </div>

          <div className="p-6 shadow rounded-lg hover:shadow-xl transition">
            <h3 className="font-bold text-lg text-red-500">Modern Designs</h3>
            <p className="text-gray-600 mt-2">
              Blending tradition with contemporary styles.
            </p>
          </div>

        </div>
      </div>

      {/* EXTRA SECTION */}
      <div className="py-12 text-center px-6">
        <h2 className="text-2xl font-bold mb-4">
          Our Mission
        </h2>

        <p className="max-w-3xl mx-auto text-gray-600">
          Our mission is to provide high-quality jewellery that celebrates
          life’s special moments. We aim to bring happiness and confidence to
          every customer through our designs.
        </p>
      </div>

    </div>
  );
};

export default About;