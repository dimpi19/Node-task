const blogData = require("../modal/blogmodal")

const addData = async (req, res) => {
    const data = await blogData.create(req.body);
    res.redirect("/blog")
}

const getData = async (req, res) => {
    const data = await blogData.find({});
    res.render("home", { data })
}

const local = async (req, res) => {
    res.send("sucess")
}

module.exports = {
    addData,
    getData,
    local
}