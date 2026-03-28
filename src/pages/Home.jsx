import Navbar from "../components/Navbar";
import CategorySection from "../components/CategorySection";
import GiftSection from "../components/GiftSection";
import GenderSection from "../components/GenderSection";
import WeeklyCollection from "../components/WeeklyCollection";
import LegacySection from "../components/LegacySection";
import Footer from "../components/Footer";
import Banner from "../components/Banner";
import OfferPopup from "../components/OfferPopup";
import ContactButtons from "../components/ContactButtons";

const Home = () => {
  return (
    <>
      <Navbar />
<Banner/>
      <OfferPopup />

      <CategorySection />
      <GiftSection />
      <GenderSection />
      <WeeklyCollection />
      <LegacySection />

      <Footer />
      <ContactButtons />
    </>
  );
};

export default Home;