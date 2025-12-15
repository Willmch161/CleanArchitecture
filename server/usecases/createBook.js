const { books } = require("./getBooks");

module.exports = function createBook(title, price) {
    if (!title || !price) throw new Error("All fields required");

    const newBook = {
        id: Date.now(),
        title,
        price
    };

    books.push(newBook);
    return newBook;
};