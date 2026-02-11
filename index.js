const express = require("express");
const mongoose = require("mongoose");
const app = express();
const urlModel = require("./models/shortens");
const UserRouter = require("./router/user");
const Port = 3000;
const mongoUrl = "mongodb://127.0.0.1:27017/urlShortner2";
const {connectMongoDb} = require("./connections/connection");
const url = require("./models/shortens");
const USERS = require("./models/user");
//ye jo file h wo router wali file se aari h
const urlrouter = require("./router/shortner");
const ejs = require("ejs");
const cookieParser = require("cookie-parser");
const path = require("path")
const { maintainLoggedInUser } = require("./middleware/userLogin");

const static = require("./router/staticpages");

connectMongoDb(mongoUrl).then(()=>{
    console.log("connected")
})
.catch((err)=>{
    console.log(err);
});

// this is the middle ware jaha se hum raw data uthane ka kaam krenge
app.set('view engine', 'ejs')
app.set('views', path.resolve("./views"))
// app.use(UserRouter);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));



// app.get("/", (req, res) => {
//   res.render("login");
// });

// app.get("/signup", (req, res) => {
//   res.render("signup");
// });

// app.get("/dashboard", async (req, res) => {
//   const urls = await urlModel.find({});
//   res.render("dashboard", { urls });
// });

// app.get("/ssr", async (req, res)=>{
// const allUrls = await url.find({})
// console.log(allUrls)

// res.render("Home",{allUrls})
// });
app.use(cookieParser());

app.use("/", static)
app.use("/user", UserRouter);
// app.get("/users", async (req, res)=>{
// const allUsers = await USERS.find({})
// console.log(allUsers)
// return res.json({allUsers})
// });

//Redirect route
app.use("/:shortId", urlrouter);

app.use("/shortner", maintainLoggedInUser, urlrouter);




app.listen(Port, ()=>{
    console.log("Server Established")
});