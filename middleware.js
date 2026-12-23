const Listing = require("C:\\Users\\ypran\\Downloads\\Major Project 1\\models\\listing.js");
const { listingSchema , reviewSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");
const Review = require("./models/review.js");


module.exports.isloggedIn = (req, res , next) =>{
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create listings!");
        return res.redirect("/login")
    }
     next();
 }

// as passport reset session and locals can be accessed everywhwere
 module.exports.saveRedirectUrl =(req , res , next) => {
    if(req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;

    }
    next();
 }

 module.exports.isOwner = async (req , res , next) => {
    let {id} = req.params;
    let listing = await Listing.findById(id); // listing comes from database
  if(!listing.owner._id.equals(res.locals.curuser._id)) {
    req.flash("error", "You are not the owner of listing");
    return res.redirect(`/listings/${id}`)
  }
   next();
 }

 module.exports.isreviewAuthor= async (req , res , next) => {
    let {id,reviewId} = req.params;
    let review = await Review.findById(reviewId); // listing comes from database
  if(!review.author._id.equals(res.locals.curuser._id)) {
    req.flash("error", "You are not the owner of review");
    return res.redirect(`/listings/${id}`)
  }
   next();
 }


 module.exports.validateListing =(req, res, next) => {
   let { error } = listingSchema.validate(req.body);
   if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
   } else {
    next();
   }
};

module.exports.validateReview=(req, res, next) => {
   let { error } = reviewSchema.validate(req.body);
   if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
   } else {
    next();
   }
}; 

