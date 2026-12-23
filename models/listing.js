const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");
const { urlencoded } = require("express");
const categories = require("../utils/categories.js");


main().then(() => {
    console.log("connected to Db");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/WanderLust');
}
const listingSchema = new Schema({
    title:{ 
        type:String,
        requird:true,
    } ,   
    description: String,
    image: { 
       url: String,
       filename: String,
       
    },      
         
    price: {
    type:Number,
    required:true,
    default:0,
    },
    location: String,
    country: String,
    category: {
    type: String,
    enum: categories.map((c) => c.value),
    default: "Trending",
    },
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    geometry: {
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }

});
//if delete post than review must be deleted from the database
listingSchema.post("findOneAndDelete", async (listing) => {
    if(listing) {
        await Review.deleteMany({_id : {$in: listing.reviews}})
    }
});

const Listing = mongoose.model("Listing" , listingSchema);
 module.exports = Listing;