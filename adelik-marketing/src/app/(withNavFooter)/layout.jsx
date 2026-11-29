import TopNav from "@/components/shared/TopNav";
import Footer from "../../components/shared/Footer";
import Navbar from "../../components/shared/Navbar";

const MainLayout = ({ children }) => {
  return (
    <div className="relative">
      <div className="sticky top-0 z-50">
        <TopNav />
      </div>
      <div className="sticky top-0 lg:top-8 z-50">
        {" "}
        <Navbar />
      </div>
      <div>{children}</div>
      <Footer />
    </div>
  );
};

export default MainLayout;
