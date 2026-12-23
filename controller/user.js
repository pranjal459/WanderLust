const User = require("../models/user.js");



module.exports.getsignup = (req , res)  => {
    res.render("users/signup.ejs");
}

module.exports.postsignup = async(req , res) => {
        try {
            let {username, email, password} = req.body;
            const newUser = new User({email, username});
            const registereduser = await User.register(newUser , password);
            console.log(registereduser );
            req.login(registereduser, (err) => {
               if(err) {
                return next(err);
               } 
                req.flash("success", "Welcome to WanderLust");
                res.redirect("/listings");
            });
           

        } catch(e){
            req.flash("error", e.message);
            res.redirect("/signup");
        }
     
    }

module.exports.getlogin = (req , res)  => {
    res.render("users/login.ejs");
}  

module.exports.postlogin =  
    async(req, res) => {
        req.flash("success", "Welcome back to WanderLust");
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
    }

 module.exports.logout = (req ,res, next)  => {
    req.logout((err) => {
        if(err) {
            return next(err);
        }
        req.flash("success" , "You are logged out");
        res.redirect("/listings");
    })
}