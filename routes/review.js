const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/review");
const { validateReview, isloggedIn, isreviewAuthor } = require("../middleware");
const Listing = require("../models/listing");
const { createReview, destroye } = require("../controllers/review");

// reviews

router.post("/", isloggedIn, validateReview, wrapAsync(createReview));

router.delete("/:reviewId", isloggedIn, isreviewAuthor, wrapAsync(destroye));

module.exports = router;
