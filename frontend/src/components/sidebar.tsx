import "../styles/sidebar.css";
import { Link } from "react-router";

interface SidebarProps {
  toggle: boolean;
  onChangeToggle: () => void;
}

const Sidebar = ({ toggle, onChangeToggle }: SidebarProps) => {
  return (
    <>
      <div className={`sidebar shadow ${toggle ? "active" : ""}`}>
        <button id="close-btn" onClick={onChangeToggle}>
          <i className="bi bi-x"></i>
        </button>
        <div className="sidebar-header shadow-sm">
          <p className="title d-flex justify-content-center align-items-center pt-3">
            وقتی از تکنولوژی
            <br /> خسته شدی!!!
          </p>
        </div>
        <div className="sidebar-body">
          <div className="search mx-2 my-4 shadow-sm">
            <div className="input-group">
              <input
                type="text"
                placeholder="کتاب مورد نظرت رو وارد کن..."
                className="form-control"
              />
              <button className="find btn btn-primary">
                <i className="bi bi-search"></i>
              </button>
            </div>
          </div>
          <div className="navigation">
            <ul className="nav-list d-flex flex-column align-items-center">
              <li className="nav-item shadow-sm">
                <Link to="/home" className="nav-link">
                  صفحه اصلی
                </Link>
              </li>
              <li className="nav-item shadow-sm">
                <Link to="/profile" className="nav-link">
                  پروفایل من
                </Link>
              </li>
              <li className="nav-item shadow-sm">
                <Link to="/add" className="nav-link">
                  ثبت کتاب جدید
                </Link>
              </li>
              <li className="nav-item shadow-sm">
                <Link to="/favorates" className="nav-link">
                  مورد علاقه ها
                </Link>
              </li>
              {window.localStorage.getItem("token") ? (
                <>
                  <li
                    className="nav-item shadow-sm"
                    onClick={() => window.localStorage.removeItem("token")}
                  >
                    <a href="/home" className="nav-link">
                      خروج
                    </a>
                  </li>
                </>
              ) : (
                <>
                  <li className="nav-item shadow-sm">
                    <Link to="/login" className="nav-link">
                      ورود / ثبت نام
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
