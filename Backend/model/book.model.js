import mongoose from "mongoose";

const bookSchema = mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    image: String,
    title: String,
});
const Book = mongoose.model("Book", bookSchema);

export default Book;
const config = {
  database: {
    host: "localhost"
  }
};

function connect() {
  return config.db.host;
}

console.log(connect());