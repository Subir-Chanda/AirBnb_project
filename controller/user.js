const passport = require("passport");
const User = require("../models/user");
// home
module.exports.home=(req,res)=>{

    if(req.isAuthenticated()){

        return res.redirect("/listings");
    }

    res.redirect("/login");
}
// register page
module.exports.registerPage=(req,res)=>{

    res.render("users/register");
}
// register user
module.exports.registerUser=async(req,res)=>{

    try{

        const {username,email,password}=req.body;

        const newUser=new User({
            username,
            email
        });

        const registeredUser = await User.register(newUser,password);

        req.flash("success","Registration Successful! Please Login.");

        res.redirect("/login");

    }catch(err){

       if(err.code === 11000){

          req.flash("error","Email already exists!");

       }else{

           req.flash("error",err.message);
       } 
      res.redirect("/register");
    }
}
// login page
module.exports.loginPage=(req,res)=>{

    res.render("users/login");
}
// login user
module.exports.loginUser=[ passport.authenticate("local",{

        failureRedirect:"/login",

        failureFlash:true
    }),

    (req,res)=>{

        req.flash("success","Welcome Back!");

        res.redirect("/listings");
    }]
// logout
module.exports.logOut=(req,res,next)=>{

    req.logout((err)=>{

        if(err){

            return next(err);
        }

        req.flash("success","Logged Out!");

        res.redirect("/login");
    });
}