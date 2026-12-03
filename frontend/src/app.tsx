import "./styles/main.css";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import Sidebar from "./components/sidebar";
import HomePage from "./pages/homePage";

const App = () => {
  return (
    <>
      <Sidebar />
      <HomePage />
    </>
  );
};

export default App;
