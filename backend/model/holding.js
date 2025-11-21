const { Schema, model, default: mongoose } = require("mongoose");

const Holdingschema = new Schema ({
name: String,
    qty: Number,
    avg: Number,
    price: Number,
    net: String,
    day: String,

}) 

const holding = mongoose.model("holding", Holdingschema);

module.exports = holding;