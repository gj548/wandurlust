const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/review");
const { validateReview, isloggedIn, isreviewAuthor } = require("../middleware");
const Listing = require("../models/listing");
const { createReview, destroyeReview } = require("../controllers/review");
const router = express.Router({ mergeParams: true });

// post  REview route
router.post("/", isloggedIn, validateReview, wrapAsync(createReview));

//delete review rout

router.delete(
  "/:reviewId",
  isloggedIn,
  isreviewAuthor,
  wrapAsync(destroyeReview),
);

module.exports = router;
