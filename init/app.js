const mongoose = require("mongoose");
const initdata = require("C:\\Users\\ypran\\Documents\\Major Project\\init\\data.js");
const Listing = require ("C:\\Users\\ypran\\Documents\\Major Project\\models\\listing.js");

main()
.then(() => {
    console.log("connected to Db");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/WanderLust');
}

const initDB = async () => {
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj) => ({
      ...obj,
      owner:"68c31205a4d434bb81565c67",
    }))
    await Listing.insertMany(initdata.data);
    console.log("data was initialized");
};

initDB();
