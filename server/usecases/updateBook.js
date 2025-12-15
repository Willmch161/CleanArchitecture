const { books } = require("./getBooks");

module.exports = function updateBook(id, title, price) {
    const book = books.find(b => b.id == id);
    if (!book) throw new Error("Book not found");

    book.title = title;
    book.price = price;
    return book;
};