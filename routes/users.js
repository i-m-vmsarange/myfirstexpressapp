// install mongoosejs
// require and setup connection
// make schema
// create model and export
const mongoose = require("mongoose"); // import mongoose

mongoose.connect("mongodb://127.0.0.1:27017/practicekaro"); // here mongoose helps to connect mongodb to database

const userschema = mongoose.Schema({
  username: String,
  name: String,
  age: Number,
});

module.exports = mongoose.model("user", userschema);
