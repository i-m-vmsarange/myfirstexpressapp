var express = require("express");
var router = express.Router();
const userModel = require("./users");

/* GET home page. */
router.get("/", function (req, res, next) {
  // req.session.ban = true;
  res.cookie("age", 25);
  res.render("index", { title: "Express" });
});

// router.get("/checkban", function (req, res, next) {
//   if (req.session.ban === true) {
//     res.send("You are banned");
//   } else {
//     res.send("not banned");
//   }
// });

// router.get("/removeban", function (req, res) {
//   req.session.destroy(function (err) {
//     if (err) throw err;
//     res.send("removed ban");
//   });
// });
// // /* POST user info. */
// // router.get("/create", async function (req, res, next) {
// //   const createdUser = await userModel.create({
// //     username: "harsh@123",
// //     age: 23,
// //     name: "harsh",
// //   });
// //   res.send(createdUser);
// // });

// // get user

// router.get("/find", async function (req, res, next) {
//   let allusers = await userModel.findOne({ username: "harsh@123" });
//   res.send(allusers);
// });

// router.get("/delete", async function (req, res, next) {
//   let deletedUser = await userModel.findOneAndDelete({ username: "harsh@123" });
//   res.send(deletedUser);
// });

router.get("/read", function (req, res) {
  console.log(req.cookies);
  res.send("check");
});

router.get("/deleteCookie", function (req, res) {
  res.clearCookie("age");
  res.send("Cookie deleted");
});
module.exports = router;
