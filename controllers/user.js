const User = require("../models/user");

module.exports.rendersignupform = async (req, res) => {
  res.render("./user/signup");
};

module.exports.signup = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    let newUser = new User({
      email,
      username,
    });
    let registerUser = await User.register(newUser, password);

    // so by this hum automatically sign in ho jayenge agter signup
    req.login(registerUser, (err) => {
      if (err) {
        return next(err);
      }

      req.flash("success", "Welcome to Wanderlust!");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.renderLoginform = (req, res) => {
  res.render("./user/login.ejs");
};

module.exports.login = async (req, res) => {
  req.flash("success", "Welcome back to Wanderlust!");

  res.redirect(res.locals.redirectUrl || "/listings");
};

module.exports.logout = (req, res) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }

    req.flash("success", "you are logged out");
    res.redirect("/listings");
  });
};
