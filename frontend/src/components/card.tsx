import Card from "react-bootstrap/Card";
import "../styles/card.css";
import { useNavigate } from "react-router";
import type { Book } from "../models/book";
import bookService from "../services/book";
import RemoveModal from "./removeModal";
import { useState } from "react";
import { toast } from "react-toastify";

interface CardComponentProps {
  data: Book;
  onRemoveBook: (id: string) => void;
  onFavorateBook: (id: string) => void;
}

const CardComponent = ({
  data,
  onRemoveBook,
  onFavorateBook,
}: CardComponentProps) => {
  const [show, setShow] = useState<boolean>(false);
  const [favorate, setFavorate] = useState<boolean>(data.favorate);
  const [loadFavorate, setLoadFavorate] = useState<boolean>(true);

  const handleShow = (): void => {
    setShow(true);
  };

  const handleHide = (): void => {
    setShow(false);
  };
  const navigate = useNavigate();

  const handleRemove = async () => {
    if (window.localStorage.getItem("token")) {
      try {
        const response = await bookService.remove(data._id);
        console.log(response.data.response);
        onRemoveBook(data._id);
        toast.success(`کتاب ${data.name} با موفقیت پاک شد`);
      } catch (e: any) {
        toast.error(e.response.data.response);
      }
    } else toast.warning("ابتدا باید وارد حسابت بشی");
  };

  const handleFavorate = async () => {
    if (window.localStorage.getItem("token")) {
      try {
        setLoadFavorate(false);
        const response = await bookService.favorate(data._id);
        onFavorateBook(data._id);
        setFavorate(!favorate);
        if (!favorate) {
          toast.info(`کتاب ${data.name} به علاقه مندی ها اضافه شد`);
        } else {
          toast.info(`کتاب ${data.name} از علاقه مندی ها پاک شد`);
        }
        setLoadFavorate(true);
      } catch (e: any) {
        console.log(e.response.data.response);
      }
    } else toast.warning("ابتدا باید وارد حسابت بشی");
  };

  return (
    <>
      <div className="col-lg-3 col-md-4 col-sm-6 p-2 px-4 px-sm-2">
        <Card className="shadow card-component border-0">
          <Card.Header className="card-component-header border-0">
            <div className="cover">
              <img
                src={bookService.cover(data._id)}
                alt="Cover"
                className="img-fluid"
                onError={(e) =>
                  (e.currentTarget.src = "./images/Library-3.jpg")
                }
              />
            </div>
          </Card.Header>
          <Card.Body className="card-component-body border-0 d-flex justify-content-around flex-wrap">
            <p className="name badge bg-primary">{data.name}</p>
            <p className="author badge bg-primary">{data.author}</p>
            <p className="translator badge bg-primary">{data.translator}</p>
            <p className="publisher badge bg-primary">{data.publisher}</p>
            <p className="description badge bg-primary">{data.subject}</p>
          </Card.Body>
          <Card.Footer className="card-component-footer border-0 text-center">
            <div className="row">
              <div className="col-4">
                <button
                  className="btn btn-success w-100"
                  onClick={() => navigate(`/book/${data._id}`)}
                >
                  <i className="bi bi-book"></i>
                </button>
              </div>
              <div className="col-4">
                <button className="btn btn-danger w-100" onClick={handleShow}>
                  <i className="bi bi-trash"></i>
                </button>
              </div>
              <div className="col-4">
                <button
                  className={`btn btn-warning w-100 ${loadFavorate === false ? "disabled" : ""}`}
                  onClick={handleFavorate}
                >
                  <i
                    className={`bi ${favorate ? "bi-star-fill" : "bi-star"} text-white`}
                  ></i>
                </button>
              </div>
            </div>
          </Card.Footer>
        </Card>
      </div>
      <RemoveModal
        show={show}
        onClose={handleHide}
        name={data.name}
        onRemove={handleRemove}
      />
    </>
  );
};

export default CardComponent;
