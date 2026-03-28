import { useParams } from "react-router-dom";

const dummyImg = "https://via.placeholder.com/300x300?text=Jewellery";

const productsData = [
  { id: 1, name: "Gold Ring", category: "ring", price: 20000, img: dummyImg },
  { id: 2, name: "Diamond Ring", category: "ring", price: 50000, img: dummyImg },
  { id: 3, name: "Gold Chain", category: "chain", price: 70000, img: dummyImg },
  { id: 4, name: "Bracelet", category: "bracelet", price: 15000, img: dummyImg },
];

const Product = () => {
  const { items } = useParams();

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">
        All Jewellery
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {productsData.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded shadow">

            <div className="bg-[#f9f5ec] p-4 rounded">
              <img src={item.img} className="w-full h-40 object-contain" />
            </div>

            <h3 className="mt-2 font-semibold">{item.name}</h3>
            <p className="text-red-500">₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;