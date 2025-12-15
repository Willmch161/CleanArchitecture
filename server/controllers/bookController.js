const getBooks = require("../usecases/getBooks");
const createBook = require("../usecases/createBook");
const updateBook = require("../usecases/updateBook");
const deleteBook = require("../usecases/deleteBook");

exports.list = (req, res) => {
    res.json(getBooks());
};

exports.create = (req, res) => {
    try {
        const book = createBook(req.body.title, req.body.price);
        res.status(201).json(book);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

exports.update = (req, res) => {
    try {
        const book = updateBook(
            req.params.id,
            req.body.title,
            req.body.price
        );
        res.json(book);
    } catch (e) {
        res.status(404).json({ error: e.message });
    }
};

exports.remove = (req, res) => {
    try {
        deleteBook(req.params.id);
        res.json({ message: "Book deleted" });
    } catch (e) {
        res.status(404).json({ error: e.message });
    }
};