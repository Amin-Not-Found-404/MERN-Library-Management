import "../styles/addBookPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";

const AddBookPage = () => {
  return (
    <>
      <div className="row m-0">
        <div className="col-3"></div>
        <div className="col-9">
          <div className="add-book d-flex justify-content-center align-items-center">
            <div className="wrapper">
              <form>
                <p className="title">شروع هر کتاب یه سفره جدیده!</p>
                <div className="row m-0">
                  <div className="col-6 my-3">
                    <Input type="text" id="name" label="نام کتاب" />
                  </div>
                  <div className="col-6 my-3">
                    <Input type="text" id="author" label="نام نویسنده" />
                  </div>
                  <div className="col-6 my-3">
                    <Input type="text" id="translator" label="مترجم" />
                  </div>
                  <div className="col-6 my-3">
                    <Input type="text" id="publisher" label="ناشر" />
                  </div>
                  <div className="col-6 my-3">
                    <Input type="text" id="subject" label="موضوع" />
                  </div>
                  <div className="col-6 my-3">
                    <Input type="text" id="genre" label="سبک" />
                  </div>
                  <div className="col-12 my-3 w-50 mx-auto">
                    <input type="file" className="form-control" />
                  </div>
                </div>
                <div className="row m-0 d-flex justify-content-center align-items-center">
                  <div className="col-4 my-4">
                    <SubmitBtn label="افزودن" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddBookPage;
