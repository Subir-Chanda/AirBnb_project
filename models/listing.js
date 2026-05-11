const mongoose = require('mongoose');
const review=require('./reviews.js')



const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
    },
    image: {
        type: String,
        default: "https://www.eclosio.ong/en/homepage/default/images/default_listing_image.jpg"
    },
    price: {
        type: Number,
        default:0
    },
    location: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true       
    },
    reviews:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Review"
        }
    ]
});


// middleware to casecade delete the reviws
listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await review.deleteMany({
            _id: { $in: listing.reviews }
        });
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;
