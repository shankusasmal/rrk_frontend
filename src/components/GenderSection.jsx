import { useState, useRef } from "react";
import engagmentring from "../assets/images/engagmentring.jpg";

const data = {
  women: [
    { name: "Rings", img: engagmentring },
    { name: "Earrings", img: engagmentring },
    { name: "Pendants", img: engagmentring },
    { name: "Chains", img: engagmentring },
    { name: "Bracelets", img: engagmentring },
  ],
  men: [
    { name: "Rings", img: engagmentring },
    { name: "Studs", img: engagmentring },
    { name: "Bracelets", img: engagmentring },
    { name: "Chains", img: engagmentring },
  ],
  kids: [
    { name: "Rings", img: engagmentring },
    { name: "Lockets", img: engagmentring },
    { name: "Chains", img: engagmentring },
  ],
};

const GenderSection = () => {
  const [active, setActive] = useState("women");
  const scrollRef = useRef();

  const scroll = (dir) => {
    const width = 300;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <div className="py-12 bg-[#f5f3ef] text-center px-[2vw]">

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        {["women", "men", "kids"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`
              px-5 py-2 rounded-md text-sm font-medium
              ${
                active === tab
                  ? "bg-gradient-to-r from-yellow-500 to-yellow-700 text-white"
                  : "bg-gray-200"
              }
            `}
          >
            {tab === "women"
              ? "Women's Jewellery"
              : tab === "men"
              ? "Men's Jewellery"
              : "Kids Jewellery"}
          </button>
        ))}
      </div>

      {/* Wrapper */}
      <div className="relative">

        {/* LEFT ARROW (hidden on mobile) */}
        <button
          onClick={() => scroll("left")}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 bg-yellow-500 text-white p-2 rounded-full z-10 shadow-md hover:scale-110 transition"
        >
          ‹
        </button>

        {/* CONTENT */}
        <div
          ref={scrollRef}
          className="
            md:flex md:gap-6 md:overflow-x-auto md:scroll-smooth md:px-8
            grid grid-cols-2 gap-4
          "
        >
          {data[active].map((item, index) => (
            <div
              key={index}
              className="
                md:min-w-[240px]
                h-[160px] md:h-[180px]
                relative group overflow-hidden rounded-xl cursor-pointer
              "
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition"></div>

              {/* Text */}
              <p className="absolute bottom-3 left-3 text-white italic font-semibold">
                {item.name}
              </p>
            </div>
          ))}
        </div>

        {/* RIGHT ARROW (hidden on mobile) */}
        <button
          onClick={() => scroll("right")}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-yellow-500 text-white p-2 rounded-full z-10 shadow-md hover:scale-110 transition"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default GenderSection;