import "../styles/addBookPage.css";
import Input from "../components/input";
import SubmitBtn from "../components/submitBtn";
import { useState, type FormEvent } from "react";
import bookService from "../services/book";
import { toast } from "react-toastify";
import Alert from "../components/alert";

const AddBookPage = () => {
  const [name, setName] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [translator, setTranslator] = useState<string>("");
  const [publisher, setPublisher] = useState<string>("");
  const [subject, setSubject] = useState<string>("");
  const [genre, setGenre] = useState<string>("");
  const [aboutBook, setAboutBook] = useState<string>("");
  const [aboutAuthor, setAboutAuthor] = useState<string>("");
  const [cover, setCover] = useState<File | null>(null);
  const [errors, setErrors] = useState<string[] | string>([]);
  const [loadSubmit, setLoadSubmit] = useState<boolean>(true);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", name);
    formData.append("author", author);
    formData.append("translator", translator);
    formData.append("publisher", publisher);
    formData.append("subject", subject);
    formData.append("genre", genre);
    formData.append("aboutBook", aboutBook);
    formData.append("aboutAuthor", aboutAuthor);

    cover && formData.append("cover", cover);

    try {
      setLoadSubmit(false);
      const response = await bookService.create(formData);
      const data = response.data;
      toast.success(data.response);
      setName("");
      setAuthor("");
      setTranslator("");
      setPublisher("");
      setSubject("");
      setGenre("");
      setAboutBook("");
      setAboutAuthor("");
      setCover(null);
    } catch (e: any) {
      setErrors(e.response.data.response);
    }
    setLoadSubmit(true);
  };

  return (
    <>
      {errors.length !== 0 && <Alert errors={errors} />}
      <div className="add-book d-flex justify-content-center align-items-center">
        <div className="wrapper shadow">
          <form noValidate onSubmit={handleSubmit}>
            <p className="title">شروع هر کتاب یه سفره جدیده!</p>
            <div className="row m-0">
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="name"
                  label="نام کتاب"
                  value={name}
                  setValue={setName}
                />
              </div>
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="author"
                  label="نام نویسنده"
                  value={author}
                  setValue={setAuthor}
                />
              </div>
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="translator"
                  label="مترجم"
                  value={translator}
                  setValue={setTranslator}
                />
              </div>
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="publisher"
                  label="ناشر"
                  value={publisher}
                  setValue={setPublisher}
                />
              </div>
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="subject"
                  label="موضوع"
                  value={subject}
                  setValue={setSubject}
                />
              </div>
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="genre"
                  label="سبک"
                  value={genre}
                  setValue={setGenre}
                />
              </div>
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="about-book"
                  label="درباره کتاب"
                  value={aboutBook}
                  setValue={setAboutBook}
                />
              </div>
              <div className="col-sm-6 my-2">
                <Input
                  type="text"
                  id="about-author"
                  label="درباره نویسنده"
                  value={aboutAuthor}
                  setValue={setAboutAuthor}
                />
              </div>
              <div className="col-12 my-2 w-50 mx-auto">
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setCover(e.target.files?.[0] || null)}
                />
              </div>
            </div>
            <div className="row m-0 d-flex justify-content-center align-items-center">
              <div className="col-sm-4 my-sm-5 my-2">
                <SubmitBtn label="افزودن" loadSubmit={loadSubmit} />
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddBookPage;
