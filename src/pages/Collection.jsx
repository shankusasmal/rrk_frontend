import { useParams, useLocation } from "react-router-dom";
import { useState } from "react";

const dummyImg = "https://via.placeholder.com/300x300?text=Jewellery";

const productsData = [
  {
    id: 1,
    name: "Gold Ring",
    type: "gold",
    category: "ring",
    weight: "2gm",
    price: 20000,
    img: dummyImg,
  },
  {
    id: 2,
    name: "Diamond Ring",
    type: "diamond",
    category: "ring",
    weight: "3gm",
    price: 50000,
    img: dummyImg,
  },
  {
    id: 3,
    name: "Gold Chain",
    type: "gold",
    category: "chain",
    weight: "5gm",
    price: 70000,
    img: dummyImg,
  },
];

const Collection = () => {
  const { category } = useParams();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const searchQuery = query.get("search") || "";

  const [filters, setFilters] = useState({
    type: "",
    category: category === "all" ? "" : category || "",
    weight: "",
  });

  const filteredProducts = productsData.filter((item) => {
    return (
      (!filters.type || item.type === filters.type) &&
      (!filters.category || item.category === filters.category) &&
      (!filters.weight || item.weight === filters.weight) &&
      (!searchQuery ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  });

  return (
    <div className="p-6 bg-[#f8f8f8] min-h-screen">

      <h1 className="text-2xl font-bold mb-6">
        Collection {searchQuery && `- ${searchQuery}`}
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">

        <select
          className="border p-2"
          onChange={(e) =>
            setFilters({ ...filters, type: e.target.value })
          }
        >
          <option value="">Type</option>
          <option value="gold">Gold</option>
          <option value="diamond">Diamond</option>
        </select>

        <select
          className="border p-2"
          onChange={(e) =>
            setFilters({ ...filters, category: e.target.value })
          }
        >
          <option value="">Category</option>
          <option value="ring">Ring</option>
          <option value="chain">Chain</option>
        </select>

        <select
          className="border p-2"
          onChange={(e) =>
            setFilters({ ...filters, weight: e.target.value })
          }
        >
          <option value="">Weight</option>
          <option value="2gm">2gm</option>
          <option value="3gm">3gm</option>
          <option value="5gm">5gm</option>
        </select>
      </div>

      {/* Products */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg"
            >
              <div className="bg-[#f9f5ec] p-4 rounded-lg">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-40 object-contain"
                />
              </div>

              <h3 className="mt-3 font-semibold">{item.name}</h3>
              <p className="text-gray-500 text-sm">{item.weight}</p>
              <p className="text-red-500 font-bold">₹{item.price}</p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products found
          </p>
        )}
      </div>
    </div>
  );
};

export default Collection;