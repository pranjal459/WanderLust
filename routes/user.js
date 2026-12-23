const express = require("express");
const router = express.Router();
const ExpressError = require("../utils/ExpressError.js");
const wrapAsync = require("../utils/wrapsbync.js");
const User = require("../models/user.js");
const{saveRedirectUrl} = require("../middleware.js");
const usercontroller = require("C:\\Users\\ypran\\Documents\\Major Project\\controller\\user.js")
const passport = require("passport");



router.route("/signup")
.get(usercontroller.getsignup )
.post(
    wrapAsync(usercontroller.postsignup)
);

router.route("/login")
.get(usercontroller.getlogin )
.post(saveRedirectUrl,
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash: true,
    }),
   usercontroller.postlogin
);

router.get("/logout" ,usercontroller.logout
);
module.exports = router;