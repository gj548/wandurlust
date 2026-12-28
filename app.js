if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

// Authentication
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

// Session and flash
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");

// Error handling
const ExpressError = require("./utils/ExpressError");

// Routers
const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

// Initialize Express
const app = express();

// ===================================
// 1. DATABASE CONNECTION
// ===================================

const dbUrl = process.env.ATLASDB_URL;

async function main() {
  await mongoose.connect(dbUrl);
  console.log("Connected to MongoDB");
}

main().catch((err) => {
  console.log("Database connection error:", err);
});

// ===================================
// 2. SESSION STORE
// ===================================

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("Session store error:", err);
});

// ===================================
// 3. SESSION OPTIONS
// ===================================

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};

// ===================================
// 4. GLOBAL MIDDLEWARE
// ===================================




// Body parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Method override
app.use(methodOverride("_method"));

// Session
app.use(session(sessionOptions));

// ===================================
// 5. PASSPORT CONFIGURATION
// ===================================

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use(passport.initialize());
app.use(passport.session());

// ===================================
// 6. FLASH MIDDLEWARE
// ===================================

app.use(flash());

// ===================================
// 7. RESPONSE LOCALS MIDDLEWARE
// ===================================

app.use((req, res, next) => {
  // console.log("MIDDLEWARE EXECUTED");

  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user || null;

  next();
});

// ===================================
// 8. STATIC FILES
// ===================================

app.use(express.static(path.join(__dirname, "public")));

// ===================================
// 9. EJS CONFIGURATION
// ===================================

app.engine("ejs", ejsMate);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ===================================
// 10. TEST ROUTE
// ===================================

// app.get("/test", (req, res) => {
//   console.log("TEST ROUTE WORKING");
//   res.send("Express is working!");
// });

// ===================================
// 11. HOME ROUTE
// ===================================

app.get("/", (req, res) => {
  console.log("HOME ROUTE EXECUTED");
  res.send("Home page working!");
});

// ===================================
// 12. APPLICATION ROUTERS
// ===================================

app.use("/listings", listingRouter);

app.use("/listings/:id/reviews", reviewRouter);

app.use("/", userRouter);

// ===================================
// 13. 404 ERROR HANDLER
// ===================================

app.all("/*splat", (req, res, next) => {
  next(new ExpressError(404, "Page not found"));
});

// ===================================
// 14. GLOBAL ERROR HANDLER
// ===================================

app.use((err, req, res, next) => {
  const { statusCode = 500, message = "Something went wrong" } = err;

  res.status(statusCode).render("listings/error", {
    err: { ...err, message },
  });
});

// ===================================
// 15. START SERVER
// ===================================

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
