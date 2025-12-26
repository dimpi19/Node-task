const isAuth = (req, res, next) => {
    const id = req.cookies.data;

    if (!id) {
        next()
    }
    else {
        res.redirect("/blog/addData")
    }
}

module.exports = isAuth