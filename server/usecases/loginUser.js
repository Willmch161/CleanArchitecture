const bcrypt = require("bcrypt");
const { users } = require("./registerUser");

module.exports = async function loginUser(username, password) {
    const user = users.find(u => u.username === username);
    if (!user) throw new Error("User not found");

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new Error("Invalid password");

    return { username };
};