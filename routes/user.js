const express = require("express");
const wrapAsync = require("../utils/wrapAsync");
const router = express.Router();
const passport = require("passport");

const { saveRedirectUrl } = require("../middleware");
const {
  rendersignupform,
  signup,
  renderLoginForm,
  login,
  logout,
} = require("../controllers/user");

router.get("/signup", rendersignupform);

router.post("/signup", wrapAsync(signup));

router.get("/login", renderLoginForm);

router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  login,
);

router.get("/logout", logout);

module.exports = router;
