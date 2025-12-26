const express = require("express");
const { getData, postdata, removeData, Edit, editData } = require("../controller/blogController");

const Route = express.Router();
Route.get("/", getData);
Route.post("/blog", postdata);
Route.get("/delete", removeData);
Route.get("/edit", Edit);
Route.post("/editData", editData);


module.exports = Route