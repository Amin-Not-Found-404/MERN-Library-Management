import Card from "react-bootstrap/Card";
import "../styles/card.css";
import { useNavigate } from "react-router";

const CardComponent = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="col-lg-3 col-md-4 col-sm-6 p-2 px-4 px-sm-2">
        <Card className="shadow card-component border-0">
          <Card.Header className="card-component-header border-0">
            <div className="cover">
              <img
                src="./images/بیگانه.jpg"
                alt="Cover"
                className="img-fluid"
              />
            </div>
          </Card.Header>
          <Card.Body className="card-component-body border-0 d-flex justify-content-around flex-wrap">
            <p className="name badge bg-primary">بیگانه</p>
            <p className="author badge bg-primary">آلبر کامو</p>
            <p className="translator badge bg-primary">جلال آل احمد</p>
            <p className="publisher badge bg-primary">یوشیتا</p>
            <p className="description badge bg-primary">بهترین های قرن بیستم</p>
          </Card.Body>
          <Card.Footer className="card-component-footer border-0">
            <button
              className="btn btn-secondary w-100"
              onClick={() => navigate("/book/1")}
            >
              مشاهده
            </button>
          </Card.Footer>
        </Card>
      </div>
    </>
  );
};

export default CardComponent;
