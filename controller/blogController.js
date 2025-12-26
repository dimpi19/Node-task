const blogmodal = require("../modal/Bmodal");

const postdata = async (req, res) => {
    await blogmodal.create(req.body);
    res.redirect("/blogPage");
};

const getData = async (req, res) => {
    const data = await blogmodal.find({});
    res.render("blogpage", { data });
};

const removeData = async (req, res) => {
    await blogmodal.findByIdAndDelete(req.query.id);
    res.redirect("/blogPage");
};

const Edit = async (req, res) => {
    const data = await blogmodal.findById(req.query.id);
    res.render("edit", { data });
};

const editData = async (req, res) => {
    await blogmodal.findByIdAndUpdate(req.body.id, req.body);
    res.redirect("/blogPage");
};

module.exports = {
    postdata,
    getData,
    removeData,
    Edit,
    editData
};
