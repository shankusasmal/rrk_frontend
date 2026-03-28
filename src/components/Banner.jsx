import carsole from "../assets/images/carsole.png";

const Banner = () => {
  return (
    <div
      className="
        relative w-full 
        h-[60vh] md:h-[75vh] lg:h-[90vh]
        flex items-center
        overflow-hidden
      "
    >
      {/* Background Image */}
      <img
        src={carsole}
        alt="banner"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/50 to-black/80"></div>

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-16 lg:px-24 grid md:grid-cols-2 items-center">

        {/* LEFT SIDE (IMAGE OPTIONAL) */}
        <div className="hidden md:block">
          {/* You can place product image here if needed */}
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="text-white max-w-xl ml-auto text-center md:text-left">

         

         
        </div>
      </div>
    </div>
  );
};

export default Banner;