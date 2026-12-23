const Review = require("../models/review.js");
const Listing = require ("../models/listing.js");


module.exports.postreview = async (req , res) => {
    console.log("listing id:", req.params.id);
 let listing = await Listing.findById(req.params.id);
 let newReview = new Review(req.body.review);
 newReview.author = req.user._id;
 console.log(newReview);
 console.log("review body:", req.body.review );
 await newReview.save();
 await Listing.findByIdAndUpdate(listing._id, { $push: { reviews: newReview._id } });
req.flash("success", "New Review Created");
 res.redirect(`/listings/${listing._id}`)
}


module.exports.destroyreview = async(req ,res) => {
    let {id , reviewId} = req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted");
    res.redirect(`/listings/${id}`);
  }