const Listing=require("../models/listing");
const imagekit = require("../utils/imagekit");
const listingZodSchema = require('../validators/listing.validator');

// INDEX
module.exports.index= async (req, res) => {
    const listings = await Listing.find({});
    res.render('listings/index', { listings });
}
// new
module.exports.getNew= (req, res) => {
    res.render('listings/new');
}
//create
module.exports.postNew=async (req, res) => {
    try{
        // Upload image to ImageKit
        const result = await imagekit.upload({

            file: req.file.buffer,

            fileName: req.file.originalname,

            folder: "/listings"
        });
        // create listing object
            
            const data = listingZodSchema.parse(req.body); 
            const listing = new Listing(data);
            listing.image=result.url;
            await listing.save();
            req.flash("success","successfully created");
            res.redirect('/listings');

    }catch(err){

        console.log(err);

        req.flash("error", "Something Went Wrong");

        res.redirect("/listings/new");

    }

}
//show
module.exports.show= async (req, res) => {
    const listing = await Listing.findById(req.params.id).populate("reviews");
    res.render('listings/show', { listingData: listing });
}
// edit
module.exports.edit=async (req, res) => {
    const listing = await Listing.findById(req.params.id);
    res.render('listings/edit', { listingData: listing });
}
// update
module.exports.update=async (req, res) => {
    try{
       // Validate data
        const data = listingZodSchema.parse(req.body);

        // Find existing listing
        const listing = await Listing.findById(req.params.id);

        // Update text fields
        listing.title = data.title;
        listing.description = data.description;
        listing.price = data.price;
        listing.location = data.location;

        // If new image uploaded
        if (req.file) {

            const result = await imagekit.upload({

                file: req.file.buffer,

                fileName: req.file.originalname,

                folder: "/listings"
            });

            listing.image = result.url;
        }

        // Save updated listing
        await listing.save();

        req.flash("success", "Listing Updated Successfully");

        res.redirect(`/listings/${req.params.id}`);

    }catch(err){

        console.log(err);

        req.flash("error", "Something Went Wrong");

        res.redirect("/listings/new");
    }
    
}
// delete
module.exports.delete=async (req, res) => {
    await Listing.findByIdAndDelete(req.params.id);
    res.redirect('/listings');
}