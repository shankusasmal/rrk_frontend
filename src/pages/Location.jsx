import React from 'react'

 

const Location = () => {
  return (
    <div className="bg-[#f8f5f0] min-h-screen py-12 px-4">

      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-red-600">
          Our Store Location
        </h1>
        <p className="text-gray-600 mt-2">
          Visit us for premium jewellery experience 💎
        </p>
      </div>

      {/* Main Container */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 items-center">

        {/* LEFT SIDE - ADDRESS */}
        <div className="bg-white p-8 rounded-xl shadow-lg">

          <h2 className="text-xl font-bold text-red-600 mb-4">
            Store Address
          </h2>

          <p className="text-gray-700 mb-2">
            📍 Kalna, West Bengal, India
          </p>

          <p className="text-gray-500 text-sm mb-4">
            Visit our showroom to explore exclusive jewellery collections.
          </p>

          {/* Direction Button */}
          <a
            href="https://www.google.com/maps?q=Kalna,West+Bengal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gradient-to-r from-yellow-500 to-yellow-700 text-white px-5 py-2 rounded-full hover:scale-105 transition"
          >
            Get Directions 🚗
          </a>

        </div>

        {/* RIGHT SIDE - GOOGLE MAP */}
        <div className="w-full h-[350px] rounded-xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.google.com/maps?q=Kalna,West+Bengal&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>

    </div>
  );
};

export default Location;