const Listing=require("../models/listing");
const ReviewModel = require('../models/reviews');
const { reviewSchema } = require('../validators/review_validator');
// show from
module.exports.show=(req, res) => {
    res.render('listings/reviews', { listing_id: req.params.id });
}
// create review
module.exports.create= async (req, res) => {
    const listing = await Listing.findById(req.params.id);

    const validated = reviewSchema.parse(req.body);

    const newReview = new ReviewModel(validated.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    res.redirect(`/listings/${req.params.id}`);
}