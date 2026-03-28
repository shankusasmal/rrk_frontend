import engagmentring from "../assets/images/engagmentring.jpg";

const data = [
  { name: "Birthday", img: engagmentring },
  { name: "Anniversary", img: engagmentring },
  { name: "For Mom", img: engagmentring },
  { name: "Personalized Jewellery", img: engagmentring },
  { name: "Baby Birth", img: engagmentring },
  { name: "For Him", img: engagmentring },
  { name: "For Dad", img: engagmentring },
];

export default function GiftSection() {
  return (
    <div className="bg-gray-100 py-12">

      {/* Title */}
      <div className="text-center mb-8 px-4">
        <h2 className="text-2xl font-bold">Gifting Guide</h2>
        <p className="text-gray-600 text-sm">
          With our carefully curated guide to gifting, find the perfect gift
        </p>
      </div>

      {/* Wrapper */}
      <div className="px-4 flex justify-center">

        {/* Responsive Layout */}
        <div
          className="
            flex flex-wrap justify-center gap-6   /* mobile */
            md:grid md:grid-cols-2               /* tablet */
            lg:grid-cols-3                       /* desktop */
            max-w-6xl w-full
          "
        >
          {data.map((item) => (
            <div
              key={item.name}
              className="
                w-[280px]                 /* mobile fixed */
                md:w-full                 /* reset for grid */
                h-[280px] md:h-56 lg:h-64
                relative group cursor-pointer 
                overflow-hidden rounded-xl 
                shadow-md hover:shadow-xl 
                transition transform hover:-translate-y-1
              "
            >
              {/* Image */}
              <img
                src={item.img}
                alt={item.name}
                className="
                  w-full h-full object-cover
                  transition duration-500 ease-in-out
                  group-hover:scale-110
                "
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition"></div>

              {/* Text */}
              <p className="absolute bottom-3 left-3 text-white text-lg font-semibold">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}