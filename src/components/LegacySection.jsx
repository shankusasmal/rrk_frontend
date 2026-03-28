
import rrk_logo from '../assets/images/rrk_logo.jpg'
const LegacySection = () => {
  return (
    <div className="bg-yellow-50 p-10 flex flex-col md:flex-row items-center">
      <div className="md:w-1/2">
        <h2 className="text-xl font-bold mb-4">
          The Legacy of Jewellery Shop
        </h2>
        <p>
          Since 1990, we deliver premium jewellery crafted with love.
        </p>
      </div>

      <img src={rrk_logo} className="md:w-1/2 rounded-lg" />
    </div>
  );
};

export default LegacySection;