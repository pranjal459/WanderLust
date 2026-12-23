const express = require("express");
const router = express.Router();
const Listing = require ("../models/listing.js");
const wrapAsync = require("../utils/wrapsbync.js");
const { listingSchema } = require("../schema.js");
const {isloggedIn , isOwner ,validateListing } =require("../middleware.js");
const listingcontroller = require("C:\\Users\\ypran\\Downloads\\Major Project 1\\controller\\listing.js")
const multer  = require('multer')
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage})


router.route("/")
.get(
   wrapAsync( listingcontroller.index ))
.post(isloggedIn ,
   upload.single('listing[image]'),
   validateListing,
  wrapAsync( listingcontroller.create))

router.get("/new",isloggedIn, listingcontroller.show );

router.route("/:id")
.get(wrapAsync(listingcontroller.rendershow))
.put( isloggedIn ,isOwner,
    upload.single('listing[image]'),
     validateListing,
   wrapAsync(listingcontroller.update))
.delete( isloggedIn ,isOwner,
   wrapAsync(listingcontroller.destroy));

router.get("/:id/edit", isloggedIn ,isOwner,
   wrapAsync(listingcontroller.renderedit));

module.exports = router;