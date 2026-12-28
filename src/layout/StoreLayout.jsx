import AnnouncementBar from "../components/layout/AnnouncementBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Outlet } from "react-router-dom";

const StoreLayout = () => {
  return (
    <div className="bg-background flex flex-col items-center">
      <AnnouncementBar />
      <Navbar />
      <div className="w-full ">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default StoreLayout;
