const express = require("express");

const passport = require("passport");

const router = express.Router();

const User = require("../models/user");

// contoller
const controllerUser=require("../controller/user")


// HOME
router.get("/",controllerUser.home );


// REGISTER PAGE
router.get("/register",controllerUser.registerPage);


// REGISTER USER
router.post("/register", controllerUser.registerUser);


// LOGIN PAGE
router.get("/login",controllerUser.loginPage);


// LOGIN USER
router.post("/login",controllerUser.loginUser);


// LOGOUT
router.get("/logout",controllerUser.logOut);


module.exports = router;