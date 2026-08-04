const express = require("express");
const router = express.Router();

const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");
const { validateListing, isloggedIn, isowner } = require("../middleware");
const ExpressError = require("../utils/ExpressError");
const {
  index,
  showListing,
  renderNewform,
  createListing,
  renderEditform,
  updateListing,
  deleteListing,
} = require("../controllers/listing");
const multer = require("multer");
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage });

//index,create
router
  .route("/")
  .get(wrapAsync(index))
  .post(
    isloggedIn,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(createListing),
  );

//new route
router.get("/new", isloggedIn, renderNewform);

//show,update,delete
router
  .route("/:id")
  .get(wrapAsync(showListing))
  .put(
    isloggedIn,
    isowner,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(updateListing),
  )
  .delete(isloggedIn, isowner, wrapAsync(deleteListing));

//Edit route
router.get("/:id/edit", isloggedIn, isowner, wrapAsync(renderEditform));
module.exports = router;
