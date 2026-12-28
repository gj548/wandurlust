const mongoose = require("mongoose");
const Listing = require("../models/listing");
const initData = require("./data");

const mongoUrl = "mongodb://127.0.0.1:27017/wanderlust";
main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect(mongoUrl);
}

const initDB = async () => {
  await Listing.deleteMany({});
         initData.data=initData.data.map((obj) => ({
           ...obj,
           owner: "6b300c76f5a64792e07960cf",
         }));
  await Listing.insertMany(initData.data);
  console.log("data initialized");
};

initDB();
