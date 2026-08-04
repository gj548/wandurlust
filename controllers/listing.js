const { Query } = require("mongoose");
const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;

const geocodingClient = mbxGeocoding({
  accessToken: mapToken,
});

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  //  console.log(allListings);
  res.render("./listings/index.ejs", { allListings });
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  // console.log(id);
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!listing) {
    req.flash("error", "Listing you requasted for does not exist!");
    return res.redirect("/listings");
  }

  res.render("./listings/show", { listing });
};

module.exports.renderNewform = (req, res) => {
  res.render("./listings/new.ejs");
};

module.exports.createListing = async (req, res) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 1,
    })
    .send();

  let url = req.file.path;
  let filename = req.file.filename;

  const newlisting = new Listing(req.body.listing);

  newlisting.owner = req.user._id;
  newlisting.image = { filename, url };
    
  newlisting.geometry = response.body.features[0].geometry;
  await newlisting.save();
  req.flash("success", "new Listing Created");
  res.redirect("/listings");
};

module.exports.renderEditform = async (req, res) => {
  let { id } = req.params;
  // console.log(id);

  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing you requasted for does not exist!");
    return res.redirect("/listings");
  }
  // console.log(listing);
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_100");
  res.render("./listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  if (!req.body.listing) {
    throw new ExpressError(400, "send valid data for listing");
  }
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }
  req.flash("success", "Listing Updated!");

  res.redirect("/listings");
};

module.exports.deleteListing = async (req, res) => {
  let { id } = req.params;
  let delList = await Listing.findByIdAndDelete(id);
  // console.log(delList);
  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
};
