const express = require("express");
const router = express.Router();
const {handleGenerateNewShortUrl, handleRedirectUrl, handleGetAnalytics} = require("../controllers/urlShortners")
router.get("/:shortId",handleRedirectUrl);
router.get("/analytics/:shortId",handleGetAnalytics)
router.post("/", handleGenerateNewShortUrl);
module.exports = router;