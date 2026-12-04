import "../styles/bookPage.css";
import { useState } from "react";
import AskModal from "../components/askModal";

const BookPage = () => {
  const [show, setShow] = useState<boolean>(false);

  const handleShow = (): void => {
    setShow(true);
  };

  const handleHide = (): void => {
    setShow(false);
  };

  return (
    <>
      <div className="book-page">
        <div className="row m-0">
          <div className="col-3"></div>
          <div className="col-9">
            <div className="row py-3">
              <div className="col-3">
                <div className="cover">
                  <img
                    src="../../images/بیگانه.jpg"
                    alt="Cover"
                    className="img-fluid shadow"
                  />
                </div>
              </div>
              <div className="col-9">
                <div className="info">
                  <p className="header-title">کتاب بیگانه</p>
                  <p className="body-title">درباره کتاب</p>
                  <p className="text">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Fuga, provident nihil. Fugit itaque mollitia quos minus
                    deleniti dicta assumenda ullam temporibus amet est, porro
                    facilis laboriosam quaerat eius. Ipsa odio a sint! Cumque
                    molestiae fugit illum repellendus dolore ratione officia
                    pariatur perspiciatis eveniet. Delectus, tenetur nostrum
                    aperiam eius quam illum?
                  </p>
                  <p className="body-title">درباره نویسنده</p>
                  <p className="text">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Sequi totam aliquam veniam magnam reiciendis asperiores
                    ipsum optio inventore exercitationem eius praesentium
                    similique velit consequuntur consequatur eos sit id, magni
                    sapiente necessitatibus non rem voluptatum consectetur quasi
                    atque. Corporis, nostrum dolorum nam optio unde provident
                    animi, pariatur exercitationem eligendi sint fugit.
                  </p>
                </div>
              </div>
            </div>
            <div className="row py-3">
              <div className="col-6">
                <p className="footer-title">دیدگاهت رو درباره کتاب بنویس</p>
                <textarea
                  className="form-control"
                  placeholder="اینجا بنویس..."
                ></textarea>
                <button className="btn btn-primary w-100 mt-2">
                  ارسال دیدگاه
                </button>
              </div>
              <div className="col-6">
                <p className="footer-title">درخواست امانت کتاب</p>
                <ul className="list-group">
                  <li className="list-group-item text-primary list-group-item-action">
                    ابتدا باید وارد حسابت بشی
                  </li>
                  <li className="list-group-item text-primary list-group-item-action">
                    مقداری زمان می بره تا درخواستت تایید بشه
                  </li>
                  <li className="list-group-item text-primary list-group-item-action">
                    بعد از تایید درخواست می تونی بیای کتابخونه و کتابت رو تحویل
                    بگیری
                  </li>
                  <li className="list-group-item text-primary list-group-item-action">
                    هر کتاب دو هفته اعتبار داره. حواست باشه!
                  </li>
                </ul>
                <button
                  className="btn btn-primary w-100 mt-2"
                  onClick={handleShow}
                >
                  ثبت درخواست امانت
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AskModal show={show} onClose={handleHide} />
    </>
  );
};

export default BookPage;
