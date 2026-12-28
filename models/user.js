const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const { default: passportLocalMongoose } = require("passport-local-mongoose");

const userSchema = new Schema({
  email: {
    type: String,
    require: true,
  },
});
// console.log(passportLocalMongoose);

userSchema.plugin(passportLocalMongoose);
// use beasuse it add username password hashing already for us
module.exports = mongoose.model("User", userSchema);
