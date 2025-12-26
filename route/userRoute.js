const express = require("express");
const { addData, getData } = require("../controller/userController");
const passport = require("passport");

const U_route = express.Router();

U_route.post("/addData", addData);

U_route.get("/", getData);

U_route.get("/login", (req, res) => {
    res.render("login");
});

U_route.post("/login",
    passport.authenticate("local", {
        successRedirect: "/blogPage",
        failureRedirect: "/blog/login"
    })
);
module.exports = U_route;
