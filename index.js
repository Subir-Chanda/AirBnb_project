
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const engine = require('ejs-mate');

const session = require('express-session');
const flash = require('connect-flash');
const MongoStore=require('connect-mongo').default;

const passport = require('passport');
const LocalStrategy = require('passport-local');

require('dotenv').config();


const User = require('./models/user');

const listingsRouter = require('./routes/listings');
const reviewsRouter = require('./routes/reviews');
const userRouter = require('./routes/user');

const app = express();


// MIDDLEWARE
app.use(methodOverride('_method'));

app.use(express.urlencoded({ extended: true }));

app.use(express.json());


// VIEW ENGINE
app.engine('ejs', engine);

app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));


// STATIC
app.use(express.static(path.join(__dirname, 'public')));



//Mongo_Store
const store=MongoStore.create({
    mongoUrl:process.env.DB_URL,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter:24*60
}) 
// erro handling for session
store.on("error",(err)=>{
    console.log(err);
})


// SESSION
app.use(session({
    store,

    secret:process.env.SECRET,

    resave:false,

    saveUninitialized:false,

    cookie:{

        maxAge:1000 * 60 * 60 * 24 * 7,

        httpOnly:true
    }
}));



// FLASH
app.use(flash());


// PASSPORT
app.use(passport.initialize());

app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());

passport.deserializeUser(User.deserializeUser());


// FLASH MIDDLEWARE
app.use((req,res,next)=>{

    res.locals.success=req.flash("success");

    res.locals.error=req.flash("error");

    res.locals.currUser=req.user;

    next();
});


// DATABASE
mongoose.connect(process.env.DB_URL)
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));


// ROUTES
app.use("/", userRouter);

app.use('/listings', listingsRouter);

app.use('/listings/:id/reviews', reviewsRouter);


// 404
app.use((req, res) => {

    res.status(404).send("Route not found");
});


// SERVER
app.listen(3000, () => {

    console.log("Server running on port 3000");
});