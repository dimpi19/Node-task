const mongoose = require("mongoose");
const user = mongoose.Schema({
    username: {
        type: String
    },
    password: {
        type: String
    }
})

const blogData = mongoose.model("blog", user);
module.exports = blogData