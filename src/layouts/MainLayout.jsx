import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = ({ children }) => {
  return (
    <>
      <Navbar />

      {/* Page Content */}
      <div className="min-h-[80vh]">
        {children}
      </div>

      <Footer />
    </> 
  );
};

export default MainLayout;