import "../styles/sidebar.css";

const Sidebar = () => {
  return (
    <>
      <div className="sidebar shadow">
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
                <a href="" className="nav-link">
                  صفحه اصلی
                </a>
              </li>
              <li className="nav-item shadow-sm">
                <a href="" className="nav-link">
                  پروفایل من
                </a>
              </li>
              <li className="nav-item shadow-sm">
                <a href="" className="nav-link">
                  ثبت کتاب جدید
                </a>
              </li>
              <li className="nav-item shadow-sm">
                <a href="" className="nav-link">
                  ورود / ثبت نام
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
