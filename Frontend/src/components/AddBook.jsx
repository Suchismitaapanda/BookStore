import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios";
export default function AddBook() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    image: "",
    description: "",
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Book Added:", book);

    // later you can send this to backend
    try{
    const res= await axios.post("http://localhost:4001/api/book", book)
    console.log("Book data sent to backend",res.data);
    }catch(err){
      console.log(err);
    }

    alert("Book added successfully!");
    setBook({
      title: "",
      author: "",
      genre: "",
      image: "",
      description: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white shadow-lg rounded-lg p-6"
        >
          <h1 className="text-2xl font-bold mb-4 text-center">
            Add New Book
          </h1>

          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={book.title}
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded"
            required
          />

          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={book.author}
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded"
            required
          />

          <input
            type="text"
            name="genre"
            placeholder="Genre"
            value={book.genre}
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={book.image}
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={book.description}
            onChange={handleChange}
            className="w-full mb-4 p-2 border rounded"
            rows="3"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Add Book
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
