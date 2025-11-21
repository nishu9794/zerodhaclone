const mongoose = require('mongoose');

const passportLocalMongoose = require('passport-local-mongoose');

const Userschema = new mongoose.Schema({
    email: String,
})
Userschema.plugin(passportLocalMongoose);
const User = mongoose.model("User", Userschema);
module.exports = User;