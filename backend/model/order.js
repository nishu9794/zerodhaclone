const { Schema, mongo, default: mongoose } = require("mongoose");

const orderschema = new Schema({

    name: String,
    qty: Number,
    price: Number,
    mode: String,
})
const  order = new mongoose.model("order", orderschema)
module.exports = order;   