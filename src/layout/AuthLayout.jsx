import { Outlet } from "react-router-dom";
import AnnouncementBar from "../components/layout/AnnouncementBar";

const AuthLayout = () => {
  return (
    <>
      <AnnouncementBar />
      <Outlet />
    </>
  );
};

export default AuthLayout;
