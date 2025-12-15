const bcrypt = require("bcrypt");
const users = [];

module.exports = async function registerUser(username, password) {
    if (!username || !password) {
        throw new Error("All fields required");
    }

    const exists = users.find(u => u.username === username);
    if (exists) throw new Error("User already exists");

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = { username, password: hashedPassword };
    users.push(user);

    return { username };
};

module.exports.users = users;