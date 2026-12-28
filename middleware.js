const Listing = require("./models/listing");
const Review = require("./models/review");
const { reviewSchema, listingSchema } = require("./schema");
const ExpressError = require("./utils/ExpressError");

module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errormsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errormsg);
  } else {
    next();
  }
};

module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errormsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errormsg);
  } else {
    next();
  }
};




module.exports.isloggedIn = (req, res, next) => {
  

  if (!req.isAuthenticated()) {
    // if user not log in tab req.originalurl save karayenge
    req.session.redirectUrl = req.originalUrl;

    req.flash("error", "you must be logged in to create listing!");
    return res.redirect("/login");
  }
  next();
};


//  when we login in the page our server reset the session value , so we cant get privous saved value , for that we saved value in locals
module.exports.saveRedirectUrl = (req, res, next) => {
  //    console.log("in saved:",req.session.redirectUrl);
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }
  next();
};


module.exports.isowner = async (req, res, next) => {
  let { id } = req.params;
  // console.log(id);
  let listing = await Listing.findById(id);
  

  if (!listing.owner.equals(res.locals.currUser.id)) {
    req.flash("error", "you are not the owner of the listing");
    return res.redirect(`/listings/${id}`);
  }
  next();
};


module.exports.isreviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;
  console.log("reviewAuthor");
  let review = await Review.findById(reviewId);
  if (!review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "you are not the author of the review ");
    return res.redirect(`/listings/${id}`);
  }
  next();
};