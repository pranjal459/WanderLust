require("dotenv").config();
const mongoose = require("mongoose");

async function main() {
  const local = await mongoose.createConnection("mongodb://127.0.0.1:27017/WanderLust").asPromise();
  const atlas = await mongoose.createConnection(process.env.ATLAS_DB_URL).asPromise();

  const collections = await local.db.listCollections().toArray();
  for (const { name } of collections) {
    if (name.startsWith("system.")) continue;
    const docs = await local.db.collection(name).find().toArray();
    if (!docs.length) continue;
    await atlas.db.collection(name).bulkWrite(
      docs.map((d) => ({ replaceOne: { filter: { _id: d._id }, replacement: d, upsert: true } }))
    );
    console.log(`Copied ${docs.length} documents from ${name}`);
  }

  await local.close();
  await atlas.close();
}

main().catch((err) => {
  console.log(err.message);
  process.exit(1);
});