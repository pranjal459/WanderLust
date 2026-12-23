const Listing = require ("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_API_TOKEN ;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
const categories = require("../utils/categories.js");

module.exports.index = async (req, res) => {
  const { category } = req.query;
  const filter = categories.some((c) => c.value === category) ? { category } : {};
  const allListings = await Listing.find(filter);
  res.render("index.ejs", { allListings, activeCategory: filter.category });
};

module.exports.show = (req, res) => {
 
  res.render("new.ejs");
}

module.exports.rendershow = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({
    path:"reviews",
    populate: {
      path:"author",
    }
   }).populate("owner");
  if(!listing) {
    req.flash("error", "Listing you request for does not exist!")
    res.redirect("/listings");
  }
 
  res.render("show.ejs", { listing });
}

module.exports.create = async (req, res, next) => {
  let response = await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1,
})
  .send();
  

  let url = req.file.path;
  let filename = req.file.filename;
  const newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id; // new listing should associate with new owner
  newListing.image = {url , filename};
  newListing.geometry = response.body.features[0].geometry;
  await newListing.save();
  req.flash("success", "New Listing Created");
  res.redirect("/listings");

}

module.exports.renderedit = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
    if(!listing) {
    req.flash("error", "Listing you request for does not exist!")
    res.redirect("/listings");
  }

  let originalurl = listing.image.url;
  originalurl =  originalurl.replace("/upload","/upload/,w_250")

  res.render("edit.ejs", { listing , originalurl});
}

module.exports.update = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if(typeof req.file !=="undefined") {
    let url = req.file.path;    
  let filename = req.file.filename
  listing.image = {url , filename};
  await listing.save();
  }
  
     
  req.flash("success", "listing Updated");
  return res.redirect(`/listings/${id}`);
}

module.exports.destroy = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  req.flash("success", " Listing Deleted");
   res.redirect("/listings");
  
}