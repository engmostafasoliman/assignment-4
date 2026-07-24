const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const path = require("path");
const users= [];

app.use(bodyParser.urlencoded({extended:false}));
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views","views");

app.get("/", (req, res, next) => {
    res.render("home",{pageTitle:"Home"});
});
app.get("/users", (req, res, next) => {
    res.render("users",{pageTitle:"Users",users:users});
});
app.post("/add-user", (req, res, next) => {
    users.push({name:req.body.username});
    if(req.statusCode === 200){
        res.redirect("/users");
    }
    
});


app.listen(3002);
module.exports = app;