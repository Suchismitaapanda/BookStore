import React, { useEffect, useState } from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import axios from "axios";

import Cards from "./Cards";
function Freebook() {
  const [books, setBooks] = useState([]);
  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:4001/api/getbook");
        console.log(res.data);

        setBooks(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    getBook();
  }, []);
  console.log(books);
  return (
    <>
      <div className=" max-w-screen-2xl container mx-auto md:px-20 px-4">
        <div>
          <h1 className="font-semibold text-xl pb-2">Different Books</h1>
           {/* simple grid instead of slider */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <Cards key={book.isbn} item={book} />
        ))}
      </div>
    </div>
    </div>
    </>
  );
}
export default Freebook;
