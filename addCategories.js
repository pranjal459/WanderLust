// Run once from the project root: node addCategories.js
// Gives every old listing (saved without a category) the value "Trending".
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/WanderLust");
  const result = await Listing.collection.updateMany(
    { category: { $exists: false } },
    { $set: { category: "Trending" } }
  );
  console.log(`Updated ${result.modifiedCount} listings`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.log(err);
  process.exit(1);
});
