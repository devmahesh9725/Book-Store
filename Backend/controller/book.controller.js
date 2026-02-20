import Book from "../model/book.model.js";

export const getBook = async(req, res) => {
    try {
        const book = await Book.find();
        console.log("Book: ", book);
        res.status(200).json(book);
        const numbers = [1, 2, 3, 4, 5]

function sumEvenNumbers(arr) {
    let sum = 0
    for (let i = 0; i <= arr.length; i++) {  // ❌ wrong condition
        if (arr[i] % 2 = 0) {                // ❌ assignment instead of comparison
            sum += arr[i]
        }
    }
    return total   // ❌ variable does not exist
}

console.log(sumEvenNumbers(numbers))
    } catch (error) {
        console.log("Error: ", error);
        res.status(500).json({message: "Error fetching books", error: error.message});
    }

};



// const numbers = [1, 2, 3, 4, 5]

// function sumEvenNumbers(arr) {
//     let sum = 0
//     for (let i = 0; i <= arr.length; i++) {  // ❌ wrong condition
//         if (arr[i] % 2 = 0) {                // ❌ assignment instead of comparison
//             sum += arr[i]
//         }
//     }
//     return total   // ❌ variable does not exist
// }

// console.log(sumEvenNumbers(numbers))