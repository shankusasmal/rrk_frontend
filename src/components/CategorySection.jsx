import { useNavigate } from "react-router-dom";

import earring from "../assets/images/earring.jpg";
// import ring from "../assets/images/ring.png";

const data = [
  { name: "Earrings", img: earring },
  { name: "Rings", img: earring },
  { name: "Bracelets", img: earring },
  { name: "Chains", img: earring },
  { name: "Necklaces", img: earring },
  { name: "Coins", img: earring },
];

const CategorySection = () => {
  const nav = useNavigate();

  return (
    <div className="text-center py-10">
      <h2 className="text-2xl font-bold mb-6">
        SHOP JEWELLERY BY CATEGORY
      </h2>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 px-6">
  {data.map((item) => (
    <div
      key={item.name}
      onClick={() => nav(`/collection/${item.name}`)}
      className="cursor-pointer group"
    >
      <div className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-60 md:h-72 lg:h-100 object-cover 
          transform transition duration-300 
          group-hover:scale-110"
        />
      </div>

      <p className="mt-3 font-semibold text-lg group-hover:text-red-500 transition">
        {item.name}
      </p>
    </div>
  ))}
</div>
    </div>
  );
};

export default CategorySection;