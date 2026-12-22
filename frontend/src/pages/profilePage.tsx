import "../styles/profilePage.css";
import { useState, useEffect } from "react";
import ChangeModal from "../components/changeModal";
import authService from "../services/auth";
import type { User } from "../models/user";
import moment from "jalali-moment";

const ProfilePage = () => {
  const [show, setShow] = useState<boolean>(false);
  const [user, setUser] = useState<User>();
  const m = moment();
  m.locale("fa");
  const date = m.format("YYYY/MM/DD");

  useEffect(() => {
    execute();
  }, []);

  const execute = async () => {
    try {
      const response = await authService.me();
      setUser(response.data.data);
    } catch (e: any) {
      console.log(e.response.data.response);
    }
  };

  const handleShow = (): void => {
    setShow(true);
  };

  const handleClose = (): void => {
    setShow(false);
  };

  return (
    <>
      <div className="profile">
        <div className="header shadow rounded">
          <div className="info">
            <p className="info-group shadow-sm rounded ms-2 ps-2">
              <span className="title">نام کاربری: </span>
              <span className="data">{user?.username}</span>
            </p>
            <p className="info-group shadow-sm rounded ms-2 ps-2">
              <span className="title">ایمیل: </span>
              <span className="data">{user?.email}</span>
            </p>
          </div>
          <div className="date">
            <p>{date}</p>
          </div>
          <div className="cover">
            <img src="./images/person.png" alt="Profile" className="shadow" />
          </div>
          <div className="change">
            <button
              className="btn btn-primary btn-sm shadow-sm"
              onClick={handleShow}
            >
              تغییر اطلاعات
            </button>
          </div>
        </div>
        <div className="body">
          <div className="row m-0">
            <div className="col-md-6">
              <p className="title">دیدگاه هایی که ثبت کردی</p>
              <div className="alert alert-success shadow-sm">
                <ul>
                  <li>هیچ دیدگاهی نداری</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <p className="title">کتاب هایی که درخواست کردی</p>
              <div className="alert alert-success shadow-sm">
                <ul>
                  <li>هیچ کتابی نداری</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ChangeModal show={show} onClose={handleClose} />
    </>
  );
};

export default ProfilePage;
