import { Search, Heart, ShoppingCart, User, Menu } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // show categories only on product & collection pages
  const showCategories =
    location.pathname.startsWith("/product") ||
    location.pathname.startsWith("/collection");

  // search handler
  const handleSearch = () => {
    if (!search.trim()) return;

    const lower = search.toLowerCase();

    let category = "all";
    if (lower.includes("ring")) category = "ring";
    if (lower.includes("chain")) category = "chain";
    if (lower.includes("earring")) category = "earring";

    navigate(`/collection/${category}?search=${search}`);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-red-800 to-pink-600 text-white text-center py-2 text-sm">
        SHUBH NAVRATRI ✨
      </div>

      <div className="sticky top-0 z-50 bg-white shadow">

        {/* Header */}
        <div className="flex items-center justify-between px-4 md:px-6 py-4">

          {/* Logo */}
     <Link to="/" className="flex items-center gap-2">
      
      {/* Logo Image */}
      <img
        src='/rrk_logo.jpg'
        alt="RRK Jewellers"
        className="h-10 md:h-12 lg:h-14 object-contain"
      />

      {/* Optional Text */}
      <span className="hidden md:block text-lg font-semibold text-red-600">
        RRK Jewellers
      </span>
    </Link>


          {/* Search */}
          <div className="hidden md:flex flex-col w-1/3">

            <div
              className="flex items-center border rounded-full px-4 py-2 cursor-pointer"
 onClick={() => navigate("/product")}              
            >
           <input
  type="text"
  placeholder="Search jewellery..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onFocus={() => navigate("/product")}   // ✅ key line
  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
  className="outline-none w-full"
/>

              <Search
                size={18}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSearch();
                }}
              />
            </div>

            {/* CATEGORY BUTTONS */}
            {showCategories && (
              <div className="flex gap-2 mt-2 justify-center">
                {["ring", "chain", "earring", "bracelet"].map((item) => (
                  <button
                    key={item}
                    onClick={() => navigate(`/collection/${item}`)}
                    className="bg-gray-200 px-3 py-1 rounded text-sm hover:bg-red-500 hover:text-white"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Icons */}
          <div className="flex gap-4 md:gap-6 items-center">
                        <div className="flex items-center">
  <img
    src="/badge.png"
    alt="RRK Badge"
    className="
      h-10 md:h-12 lg:h-14 
      object-contain 
      cursor-pointer
      transition duration-300 
      hover:scale-110
    "
  />
</div>

            <Menu
              className="md:hidden cursor-pointer"
              onClick={() => setOpen(!open)}
            />
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex bg-red-500 text-white gap-8 px-6 py-3">
          <Link to="/">HOME</Link>
          <Link to="/collection/ring">COLLECTIONS</Link>
          <Link to="/offers">OFFERS</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
                   <Link to="/location">LOCATION</Link>
  
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-red-500 text-white flex flex-col p-4 gap-4">
          <Link to="/" onClick={() => setOpen(false)}>HOME</Link>
          <Link to="/collection/ring" onClick={() => setOpen(false)}>COLLECTIONS</Link>
          <Link to="/offers" onClick={() => setOpen(false)}>OFFERS</Link>
          <Link to="/about" onClick={() => setOpen(false)}>ABOUT</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>CONTACT</Link>
                             <Link to="/location" onClick={() => setOpen(false)}>LOCATION</Link>

        </div>
      )}
    </>
  );
};

export default Navbar;