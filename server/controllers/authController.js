const registerUser = require("../usecases/registerUser");
const loginUser = require("../usecases/loginUser");

exports.register = async(req, res) => {
    try {
        const user = await registerUser(req.body.username, req.body.password);
        res.status(201).json({ message: "Registered", user });
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
};

exports.login = async(req, res) => {
    try {
        const user = await loginUser(req.body.username, req.body.password);
        res.json({ message: "Login successful", user });
    } catch (e) {
        res.status(401).json({ error: e.message });
    }
};