const express = require("express");
const path = require("path");
const rootDir = require("../util/paths");
const router = express.Router();




router.get("/users", (req, res, next) => {
    path.join(__dirname, "users.js");
    console.log("In the middleware from users middleware");
    res.render("users");
});


exports.routes = router;
