import Book from "../model/book.model.js";

export const getBook = async(req, res) => {
    try {
        const book = await Book.find();
        res.status(200).json(book);
    } catch (error) {
        console.log("Error: ", error);
        res.status(500).json(error);
    }
};
export const addBook = async(req, res) => {
    const { title, author, genre, image, description } = req.body;
    try {
        const newBook = new Book({
            title,
            author,
            genre,
            image,
            description,
        });
        await newBook.save();
        res.status(201).json(newBook);
    } catch (error) {
        console.log("Error: ", error);
        res.status(500).json(error);
    }   
}