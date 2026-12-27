import { Navigate, Outlet } from "react-router";
import { useContext } from "react";
import AuthContext from "../contexts/authContext";

const Protect = () => {
  const context = useContext(AuthContext);
  return (
    <>{context && context.token ? <Outlet /> : <Navigate to="/login" />}</>
  );
};

export default Protect;
