import Book from "../model/book.model.js";

export const getBook = async(req, res) => {
    try {
        const book = await Book.find();
        console.log("Book: ", book);
        res.status(200).json(book);
    } catch (error) {
        console.log("Error: ", error);
        res.status(500).json({message: "Error fetching books", error: error.message});
    }
};