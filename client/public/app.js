const root = ReactDOM.createRoot(document.getElementById("root"));

function App() {
    const [books, setBooks] = React.useState([]);
    const [title, setTitle] = React.useState("");
    const [price, setPrice] = React.useState("");

    function loadBooks() {
        fetch("/api/books")
            .then(res => res.json())
            .then(setBooks);
    }

    React.useEffect(loadBooks, []);

    function addBook() {
        fetch("/api/books", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, price })
        }).then(loadBooks);
    }

    function deleteBook(id) {
        fetch(`/api/books/${id}`, { method: "DELETE" })
            .then(loadBooks);
    }

    return React.createElement(
        "div", { style: { padding: 20, fontFamily: "Arial" } },

        React.createElement("h1", null, "📚 Book Market (CRUD)"),

        React.createElement("input", {
            placeholder: "Title",
            onChange: e => setTitle(e.target.value)
        }),
        React.createElement("input", {
            placeholder: "Price",
            onChange: e => setPrice(e.target.value)
        }),
        React.createElement(
            "button", { onClick: addBook },
            "Add Book"
        ),

        React.createElement("hr"),

        books.map(book =>
            React.createElement(
                "div", { key: book.id },
                `${book.title} - $${book.price} `,
                React.createElement(
                    "button", { onClick: () => deleteBook(book.id) },
                    "Delete"
                )
            )
        )
    );
}

root.render(React.createElement(App));