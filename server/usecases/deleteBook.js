const { books } = require("./getBooks");

module.exports = function deleteBook(id) {
    const index = books.findIndex(b => b.id == id);
    if (index === -1) throw new Error("Book not found");

    books.splice(index, 1);
};