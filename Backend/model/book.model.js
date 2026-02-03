import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
    author: String,
    genre: String,
    image: String,
    title: String,
    description: String,
});
const Book = mongoose.model("Book", bookSchema);

export default Book;