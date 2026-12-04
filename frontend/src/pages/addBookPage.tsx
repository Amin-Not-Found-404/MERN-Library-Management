import "../styles/addBookPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";

const AddBookPage = () => {
  return (
    <>
      <div className="add-book d-flex justify-content-center align-items-center">
        <div className="wrapper shadow">
          <form>
            <p className="title">شروع هر کتاب یه سفره جدیده!</p>
            <div className="row m-0">
              <div className="col-sm-6 my-2">
                <Input type="text" id="name" label="نام کتاب" />
              </div>
              <div className="col-sm-6 my-2">
                <Input type="text" id="author" label="نام نویسنده" />
              </div>
              <div className="col-sm-6 my-2">
                <Input type="text" id="translator" label="مترجم" />
              </div>
              <div className="col-sm-6 my-2">
                <Input type="text" id="publisher" label="ناشر" />
              </div>
              <div className="col-sm-6 my-2">
                <Input type="text" id="subject" label="موضوع" />
              </div>
              <div className="col-sm-6 my-2">
                <Input type="text" id="genre" label="سبک" />
              </div>
              <div className="col-sm-6 my-2">
                <Input type="text" id="about-book" label="درباره کتاب" />
              </div>
              <div className="col-sm-6 my-2">
                <Input type="text" id="about-author" label="درباره نویسنده" />
              </div>
              <div className="col-12 my-2 w-50 mx-auto">
                <input type="file" className="form-control" />
              </div>
            </div>
            <div className="row m-0 d-flex justify-content-center align-items-center">
              <div className="col-sm-4 my-sm-5 my-2">
                <SubmitBtn label="افزودن" />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddBookPage;
