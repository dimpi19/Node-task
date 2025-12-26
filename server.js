const express = require("express");
const app = express();
const db = require("./config/db");
const U_route = require("./route/userRoute");
const cookieParser = require("cookie-parser");
const Route = require("./route/blogRoute");
const localAuth = require("./auth/localAuth");
const passport = require("passport");
const session = require("express-session")

app.use(session({
    secret: "Keyboard cat",
    resave: false,
    saveUninitialized: false
}));

localAuth(passport);
app.use(passport.initialize());
app.use(passport.session())

app.use(express.urlencoded());
app.use(express.json())
app.set("view engine", "ejs")
app.use(cookieParser())
app.use("/blog", U_route)
app.use("/blogPage", Route)


app.listen(4200, () => {
    console.log("Server Listen");
})