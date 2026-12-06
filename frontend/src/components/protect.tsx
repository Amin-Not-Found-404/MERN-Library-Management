import { Navigate, Outlet } from "react-router";

const Protect = () => {
  return (
    <>
      {window.localStorage.getItem("token") ? (
        <Outlet />
      ) : (
        <Navigate to="/login" />
      )}
    </>
  );
};

export default Protect;
