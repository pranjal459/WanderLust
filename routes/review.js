const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapsbync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require ("C:\\Users\\ypran\\Documents\\Major Project\\models\\listing.js");
const {isloggedIn , validateReview, isreviewAuthor} =require("../middleware.js");
const reviewcontroller = require("C:\\Users\\ypran\\Documents\\Major Project\\controller\\review.js")




router.post("/", validateReview ,isloggedIn,
  wrapAsync(reviewcontroller.postreview));

  
router.delete("/:reviewId",isloggedIn,isreviewAuthor,
  wrapAsync(reviewcontroller.destroyreview));

  module.exports = router;