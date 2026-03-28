import { useState } from "react";

const offersData = [
  {
    id: 1,
    title: "₹500 OFF on Gold Jewellery",
    desc: "Limited festive offer on all gold items",
    date: "2026-03-25",
    img: "https://via.placeholder.com/400x250?text=Gold+Offer",
  },
  {
    id: 2,
    title: "Flat 20% OFF on Diamond Rings",
    desc: "Shine brighter with our premium diamond collection",
    date: "2026-03-20",
    img: "https://via.placeholder.com/400x250?text=Diamond+Offer",
  },
  {
    id: 3,
    title: "Buy 1 Get 1 Free on Earrings",
    desc: "Exclusive deal for festive season",
    date: "2026-03-15",
    img: "https://via.placeholder.com/400x250?text=Earring+Offer",
  },
];

const Offers = () => {
  const [sortOrder, setSortOrder] = useState("new");

  // sort offers
  const sortedOffers = [...offersData].sort((a, b) => {
    return sortOrder === "new"
      ? new Date(b.date) - new Date(a.date)
      : new Date(a.date) - new Date(b.date);
  });

  return (
    <div className="bg-[#f8f5f0] min-h-screen p-6">

      {/* Heading */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-red-600">
          Exclusive Offers
        </h1>
        <p className="text-gray-600 mt-2">
          Grab the best jewellery deals before they end!
        </p>
      </div>

      {/* Sort */}
      <div className="flex justify-end mb-6">
        <select
          className="border px-3 py-2 rounded"
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="new">Newest First</option>
          <option value="old">Oldest First</option>
        </select>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {sortedOffers.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden group"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={offer.img}
                alt={offer.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>

            {/* Content */}
            <div className="p-4 text-center">
              <h2 className="text-lg font-bold text-red-600">
                {offer.title}
              </h2>

              <p className="text-gray-600 text-sm mt-2">
                {offer.desc}
              </p>

              <p className="text-xs text-gray-400 mt-2">
                {offer.date}
              </p>

              {/* Button */}
              <button className="mt-4 bg-gradient-to-r from-yellow-500 to-yellow-700 text-white px-5 py-2 rounded-full hover:scale-105 transition">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;