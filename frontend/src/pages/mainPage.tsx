import Sidebar from "../components/sidebar";
import { Outlet } from "react-router";
import Toggle from "../components/toggle";
import { useState } from "react";

const MainPage = () => {
  const [toggle, setToggle] = useState<boolean>(false);

  const handleChangeToggle = (): void => {
    setToggle(!toggle);
  };

  return (
    <>
      <div className="row m-0">
        <div className="col-3 ps-0">
          <Sidebar toggle={toggle} onChangeToggle={handleChangeToggle} />
        </div>
        <div className="col-xl-9">
          <Toggle toggle={toggle} onChangeToggle={handleChangeToggle} />
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default MainPage;
