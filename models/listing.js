const mongoose = require("mongoose");
const Review = require("./review");
const { required } = require("joi");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    require: true,
  },
  description: String,
  image: {
    filename: {
      type: String,
      default: "listingimage",
    },
    url: {
      type: String,
      default:
        "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGdvYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
  },
  price: Number,
  location: String,
  country: String,

  reviews: [{ type: Schema.Types.ObjectId, ref: "Review" }],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  geometry:{
    type:{
      type:String,
        enum:["Point"],
        required:true
    },
  coordinates:{
    type:[Number],
    required:true,
  }
},
// catagory:{
//   type:String,
//   enum:["mountains","arctic","farms","desert"]
// }
});

listingSchema.post("findOneAndDelete",async(listing)=>{
  console.log("after delete listing it called to delete all review inside listing");
  if(listing){
   await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
   
})

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
