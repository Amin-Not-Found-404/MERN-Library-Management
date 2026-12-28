import CardComponent from "../components/card";
import { useState, useEffect } from "react";
import bookService from "../services/book";
import type { Book } from "../models/book";
import CardsSkeleton from "../components/cardsSkeleton";

const FavoratesPage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [load, setLoad] = useState<boolean>(false);

  useEffect(() => {
    execute();
  }, []);

  const execute = async () => {
    try {
      const response = await bookService.getFavorates();
      const data = response.data;
      setBooks(data.data);
      setLoad(true);
    } catch (e: any) {
      console.log(e.response.data.response);
    }
  };

  const onRemoveBook = (id: string) => {
    const updateBooks = books.filter((book) => book._id !== id);
    setBooks(updateBooks);
  };

  const onFavorateBook = (id: string) => {
    const updateBooks = books.map((book) => {
      if (book._id === id) book.favorate = !book.favorate;
      return book;
    });
    setBooks(updateBooks);
  };

  return (
    <>
      {load === false ? (
        <CardsSkeleton />
      ) : (
        <div className="row my-3">
          {books.length === 0 ? (
            <h1 className="text-center" style={{ marginTop: "40vh" }}>
              لیست علاقه مندی هات خالیه!
            </h1>
          ) : (
            <>
              {books.map((book, index) => {
                return (
                  <CardComponent
                    key={index}
                    data={book}
                    onRemoveBook={onRemoveBook}
                    onFavorateBook={onFavorateBook}
                  />
                );
              })}
            </>
          )}
        </div>
      )}
    </>
  );
};

export default FavoratesPage;
