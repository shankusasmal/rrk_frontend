import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="bg-[#f5f3ef] text-gray-800">

      {/* TOP BLACK BAR */}
      <div className="bg-black text-white px-[5vw] py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-xl md:text-2xl font-light tracking-wide">
          #FindYourSilverLining
        </h2>

        <div className="flex gap-4 text-lg">
          <FaFacebookF className="cursor-pointer hover:scale-110 transition" />
          <FaInstagram className="cursor-pointer hover:scale-110 transition" />
          <FaYoutube className="cursor-pointer hover:scale-110 transition" />
          <FaXTwitter className="cursor-pointer hover:scale-110 transition" />
          <FaWhatsapp className="cursor-pointer hover:scale-110 transition" />
        </div>
      </div>

      {/* MAIN FOOTER */}
      <div className="px-[5vw] py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* BRAND */}
        <div>
          <img
            src="/images/logo.png"
            alt="logo"
            className="w-24 mb-4"
          />
          <p className="text-sm leading-6 text-gray-600">
            Welcome to RIHI, a premium silver brand brought to you by
            PC Chandra Jewellers, where timeless elegance meets
            contemporary craftsmanship.
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-4 text-lg">
            <FaFacebookF />
            <FaInstagram />
            <FaYoutube />
            <FaXTwitter />
            <FaWhatsapp />
          </div>
        </div>

        {/* SHOP */}
        <div>
          <h3 className="font-semibold mb-4">SHOP</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Anklets</li>
            <li className="underline">Astrological Stones</li>
            <li>Coins</li>
            <li>Kid Silver Jewelry</li>
            <li>Silver Brooch Cum Pendant</li>
            <li>Silver Idols</li>
            <li>Toe Rings</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* MORE LINKS */}
        <div>
          <h3 className="font-semibold mb-4">MORE LINKS</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>About</li>
            <li>Contact us</li>
            <li>FAQ</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Return Policy</li>
            <li>Shipping Policy</li>
            <li>Verification Policy</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
         

       

          {/* Payments */}
          <div className="flex flex-wrap gap-3 mt-6">
            <img src="/images/visa.png" className="h-6" />
            <img src="/images/mastercard.png" className="h-6" />
            <img src="/images/amex.png" className="h-6" />
            <img src="/images/rupay.png" className="h-6" />
            <img src="/images/paytm.png" className="h-6" />
            <img src="/images/gpay.png" className="h-6" />
            <img src="/images/upi.png" className="h-6" />
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="text-center text-sm text-gray-600 pb-6">
        © 2026, Rihi by P. C. Chandra Jewellers
      </div>
    </div>
  );
};

export default Footer;