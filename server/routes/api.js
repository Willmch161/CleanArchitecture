const express = require("express");
const router = express.Router();
const books = require("../controllers/bookController");

router.get("/books", books.list); // READ
router.post("/books", books.create); // CREATE
router.put("/books/:id", books.update); // UPDATE
router.delete("/books/:id", books.remove); // DELETE

module.exports = router;