const root = ReactDOM.createRoot(document.getElementById("root"));

function App() {
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    fetch("/api/message")
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  return React.createElement(
    "div",
    { style: { padding: "20px", fontFamily: "Arial" } },
    React.createElement("h1", null, "Clean Architecture App"),
    React.createElement("p", null, message)
  );
}

root.render(React.createElement(App));
