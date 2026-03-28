const products = [
  {
    name: "Silhouette Earrings | Gold Plated",
    price: "₹18,500",
    img: "/images/product1.jpg",
  },
  {
    name: "Contour Earrings | Silver",
    price: "₹12,000",
    img: "/images/product2.jpg",
  },
  {
    name: "Alphabet Necklace | Gold Plated",
    price: "From ₹8,000",
    img: "/images/product3.jpg",
  },
  {
    name: "Chunky Outline Earrings | Gold Plated",
    price: "₹15,000",
    img: "/images/product4.jpg",
  },
];

const WeeklyCollection = () => {
  return (
    <div className="py-16 bg-white">

      {/* Title */}
      <h2 className="text-center text-xs tracking-[4px] text-gray-500 mb-12">
        OUR BESTSELLERS
      </h2>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 px-[5vw]">

        {products.map((item, index) => (
          <div key={index} className="text-center group cursor-pointer">

            {/* Image Box */}
            <div className="bg-gray-100 h-[260px] md:h-[320px] flex items-center justify-center overflow-hidden">
              <img
                src={item.img}
                alt={item.name}
                className="h-full object-contain transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* Text */}
            <div className="mt-4 space-y-1">
              <p className="text-sm text-gray-800">
                {item.name}
              </p>
              <p className="text-sm text-gray-500">
                {item.price}
              </p>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyCollection;