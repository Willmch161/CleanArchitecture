const books = [
    { id: 1, title: "Clean Architecture", price: 120 }
];

module.exports = function getBooks() {
    return books;
};

module.exports.books = books;