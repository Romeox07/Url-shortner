const express = require("express");
const router = express.Router();
const {getAllUrls} = require("../controllers/urlShortners");
const {handleUserlogout} = require("../controllers/user");

router.get("/", (req, res) => {
  return res.render("login");
});

router.get("/ssr", getAllUrls);
router.get("/logout", handleUserlogout);

module.exports = router;