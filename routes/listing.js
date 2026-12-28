const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listing");
const { validateListing, isloggedIn, isowner } = require("../middleware");

// cloudinary setup
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage }); // where we store data in cloudinary
const {
  index,
  newform,
  showSingleListing,
  createListing,
  renderEditForm,
  edit,
  destroye,
  searchPage,
} = require("../controllers/listing");
const router = express.Router();



// show all listings
router.get("/", wrapAsync(index));

router.get("/new", isloggedIn, newform);

router.get("/search", searchPage);
// show single listing
router.get("/:id", wrapAsync(showSingleListing));





// create

// router.post(
//   "/",isloggedIn,
//   validateListing,
//   wrapAsync(async (req, res, next) => {
//     let listings = req.body.listing;
//     const newListing = new Listing(req.body.listing);
//     await newListing.save();
//     req.flash("success","New Listing Created!");

//     res.redirect("/listings");
//   }),
// );

// router.post(
//   "/",
//   // isloggedIn,
//   // upload.single("listing[image]"),
//   // validateListing,

//   // wrapAsync(createListing),
  
// );

router.post(
  "/",
  isloggedIn,
  upload.single("listing[image]"),
  validateListing,
  wrapAsync(createListing),
);






//  edit  listing

router.get("/:id/edit", isloggedIn, wrapAsync(renderEditForm));

// update
router.put("/:id", isloggedIn, isowner, upload.single("listing[image]"), validateListing, wrapAsync(edit));

router.delete("/:id", isloggedIn, wrapAsync(destroye));

module.exports = router;
