const getMessage = require("../usecases/getMessage");

exports.getMessage = (req, res) => {
    const message = getMessage();
    res.json({ message });
};