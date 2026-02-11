const express = require("express");
const router = express.Router();
const USERS = require("../models/user");

const {handleUserSignup, handleUserlogin} = require("../controllers/user");
console.log("loaded user router");

router
    .route("/signup")
    .get((req, res)=>{
        return res.render("Signup");
    })
    .post(handleUserSignup);


router
    .route("/login")
    .get((req, res)=>{
        return res.render("login")
    })
    .post(handleUserlogin)

router.get("/logOff", (req, res)=>{
    return res.render("logedOff")
})


module.exports = router;
