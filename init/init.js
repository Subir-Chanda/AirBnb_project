const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });
const listing=require('../models/listing.js');
const sampleListing=require('./samling.js');
const url=process.env.DB_URL;

async function connect(){
    try{
        await mongoose.connect(url);
        console.log("connected to database");
    }
    catch(error){
        console.log(error);
    }
}
try{
    connect();
}catch(error){
    console.log(error);
}

// generating a fucntion to for initialize the database with sample data
async function initializeDatabase(){
    try{
        // clear the database before inserting sample data
        await listing.deleteMany({});
        console.log("cleared the database");

        // insert sample data into the database
        await listing.insertMany(sampleListing.data);
        console.log("sample data inserted");
    }
    catch(error){
        console.log(error);
    }
}

// call the function to initialize the database
initializeDatabase();