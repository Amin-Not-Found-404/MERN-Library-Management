import CardComponent from "../components/card";
import { useState, useEffect } from "react";
import bookService from "../services/book";

const HomePage = () => {
  const [books, setBooks] = useState<[]>([]);
  useEffect(() => {
    execute();
  }, []);
  const execute = async () => {
    try {
      const response = await bookService.getAll();
      const data = response.data;
      console.log(data);
    } catch (e: any) {
      console.log(e.response.data.response);
    }
  };

  return (
    <>
      <div className="row my-3">
        <CardComponent />
        <CardComponent />
        <CardComponent />
        <CardComponent />
      </div>
    </>
  );
};

export default HomePage;
