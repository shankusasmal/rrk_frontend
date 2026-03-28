import { useEffect, useState } from "react";
import offerImg from "../assets/images/engagmentring.jpg";

const OfferPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const alreadyShown = localStorage.getItem("offerPopupShown");

    if (alreadyShown) return; // ✅ never show again

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShow(true);

        // ✅ remove listener after showing once
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClose = () => {
    setShow(false);

    // ✅ store flag so it never shows again
    localStorage.setItem("offerPopupShown", "true");
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 px-4">

      <div className="
        bg-white rounded-xl overflow-hidden relative shadow-lg
        w-full max-w-[380px] sm:max-w-[420px] md:max-w-[550px] lg:max-w-[700px]
      ">

        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 bg-black text-white px-2 py-1 rounded-full text-sm"
        >
          ✕
        </button>

        {/* Image */}
        <img
          src={offerImg}
          className="w-full h-48 sm:h-56 md:h-64 lg:h-72 object-cover"
        />

        {/* Content */}
        <div className="p-4 md:p-6 text-center">

          <h2 className="text-lg md:text-2xl font-bold text-red-600">
            Festive Offer 🎉
          </h2>

          <p className="mt-2 text-base md:text-lg font-semibold">
            ₹500 OFF per gram of Gold Jewellery
          </p>

          <p className="text-xs md:text-sm text-gray-500 mt-1">
            Limited Time Offer
          </p>

          {/* Shop Now */}
          <button
            onClick={handleClose}
            className="mt-4 bg-yellow-500 text-white px-5 py-2 md:px-6 md:py-3 rounded-full hover:scale-105 transition"
          >
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default OfferPopup;