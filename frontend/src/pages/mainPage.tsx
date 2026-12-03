import Sidebar from "../components/sidebar";
import { Outlet } from "react-router";

const MainPage = () => {
  return (
    <>
      <Sidebar />
      <Outlet />
    </>
  );
};

export default MainPage;
