const express = require("express");
const path = require("path");
const apiRoutes = require("./routes/api");

const app = express();

app.use(express.json());
app.use("/api", apiRoutes);
app.use(express.static(path.join(__dirname, "../client/public")));

app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../client/public/index.html"));
});

module.exports = app;