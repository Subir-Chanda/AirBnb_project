const express = require('express');
const router = express.Router({ mergeParams: true });

const Listing = require('../models/listing');
const ReviewModel = require('../models/reviews');
const { reviewSchema } = require('../validators/review_validator');

// contoller
const contollerReview=require("../controller/reviews")

// SHOW FORM
router.get('/',contollerReview.show );

// CREATE REVIEW
router.post('/',contollerReview.create);

module.exports = router;