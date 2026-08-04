const express = require("express");
const wrapAsync = require("../utils/wrapAsync");

const router = express.Router();
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware");
const {
  signup,
  rendersignupform,
  renderLoginform,
  login,
  logout,
} = require("../controllers/user");

router.route("/signup").get(rendersignupform).post(signup);
router
  .route("/login")
  .get(renderLoginform)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    login,
  );

router.get("/logout", logout);
module.exports = router;
