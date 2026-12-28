import CardComponent from "../components/card";
import { useState, useEffect } from "react";
import bookService from "../services/book";
import type { Book } from "../models/book";
import CardsSkeleton from "../components/cardsSkeleton";
import { useSearchParams } from "react-router";
import { toast } from "react-toastify";

const HomePage = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [load, setLoad] = useState<boolean>(false);

  const [searchParams] = useSearchParams();

  useEffect(() => {
    execute();
  }, []);

  useEffect(() => {
    const query = searchParams.get("search");
    if (!query) return;
    onSearch(query);
  }, [searchParams]);

  const execute = async () => {
    try {
      const response = await bookService.getAll();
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

  const onSearch = async (q: string) => {
    try {
      setLoad(false);
      const response = await bookService.search(q);
      setBooks(response.data.data);
      setLoad(true);
    } catch (e: any) {
      toast.error(e.response.data.response);
    }
  };

  return (
    <>
      {load === false ? (
        <CardsSkeleton />
      ) : (
        <div className="row my-3">
          {books.length === 0 ? (
            ""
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

export default HomePage;
