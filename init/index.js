const mongoose=require("mongoose");
const initData = require("./data");
const Listing=require("../models/listing");

const mongoUrl = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("db Conected");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect(mongoUrl);
};


const initDB=async ()=>{
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: "6a6e41a9763f7cf72c6ca44c",
  }));
  await Listing.insertMany(initData.data);
  console.log("data inserted");
}



initDB();