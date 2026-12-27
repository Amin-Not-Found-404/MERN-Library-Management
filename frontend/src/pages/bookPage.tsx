import "../styles/bookPage.css";
import { useState, useEffect } from "react";
import AskModal from "../components/askModal";
import type { Book } from "../models/book";
import bookService from "../services/book";
import { useParams } from "react-router";
import { toast } from "react-toastify";
import authService from "../services/auth";
import BookSkeletonPage from "../components/bookSkeletonPage";

const BookPage = () => {
  const [show, setShow] = useState<boolean>(false);
  const [book, setBook] = useState<Book>();
  const [comment, setComment] = useState<string>("");
  const [load, setLoad] = useState<boolean>(false);
  const [loadComment, setLoadComment] = useState<boolean>(true);

  const { id } = useParams();

  useEffect(() => {
    execute();
    setLoad(true);
  }, []);

  const handleShow = (): void => {
    setShow(true);
  };

  const handleHide = (): void => {
    setShow(false);
  };

  const execute = async () => {
    try {
      const response = await bookService.getOne(id || "");
      setBook(response.data.data);
    } catch (e: any) {
      console.log(e.rseponse.data.response);
    }
  };

  const handleComment = async () => {
    if (!window.localStorage.getItem("token"))
      return toast.warning("ابتدا باید وارد حسابت بشی");
    if (comment === "") return toast.error("هنوز دیدگاهت رو ننوشتی");

    try {
      setLoadComment(false);
      const response = await authService.comment({
        text: comment,
        book_id: id || "",
      });
      setComment("");
      toast.success(response.data.response);
      setLoadComment(true);
    } catch (e: any) {
      toast.error(e.response.data.resposne);
    }
  };

  const handleRequest = async () => {
    if (!window.localStorage.getItem("token"))
      toast.warning("ابتدا باید وارد حسابت بشی");
    else {
      handleShow();
    }
  };

  return (
    <>
      {load === false ? (
        <BookSkeletonPage />
      ) : (
        <>
          <div className="book-page">
            <div className="row py-3">
              <div className="col-lg-3 col-sm-6">
                <div className="cover">
                  <img
                    src={bookService.cover(book?._id || "")}
                    alt="Cover"
                    className="img-fluid shadow"
                    onError={(e) =>
                      (e.currentTarget.src =
                        "../../public/images/Library-3.jpg")
                    }
                  />
                </div>
              </div>
              <div className="col-lg-9 col-sm-6 mt-4 mt-sm-0">
                <div className="info">
                  <p className="header-title">{`کتاب ${book?.name}`}</p>
                  <p className="body-title">درباره کتاب</p>
                  <p className="text">{book?.aboutBook}</p>
                  <p className="body-title">درباره نویسنده</p>
                  <p className="text">{book?.aboutAuthor}</p>
                </div>
              </div>
            </div>
            <div className="row py-3">
              <div className="col-md-6">
                <p className="footer-title">دیدگاهت رو درباره کتاب بنویس</p>
                <textarea
                  className="form-control shadow"
                  placeholder="اینجا بنویس..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                ></textarea>
                <button
                  className={`btn btn-primary w-100 mt-2 ${loadComment === false ? "disabled" : ""}`}
                  onClick={handleComment}
                >
                  ارسال دیدگاه
                </button>
              </div>
              <div className="col-md-6 mt-3 mt-md-0">
                <p className="footer-title">درخواست امانت کتاب</p>
                <ul className="list-group shadow">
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
                  onClick={handleRequest}
                >
                  ثبت درخواست امانت
                </button>
              </div>
            </div>
          </div>
          <AskModal show={show} onClose={handleHide} name={book?.name || ""} />
        </>
      )}
    </>
  );
};

export default BookPage;
