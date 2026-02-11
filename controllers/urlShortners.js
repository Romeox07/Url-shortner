
const urlModel = require("../models/shortens");
const mongoose = require("mongoose")
const shortId = require("shortid");

async function handleGenerateNewShortUrl (req, res) {
    const body = req.body;
    
    if(!body.url){
        return res.status(400) .json({msg : "url is required"})
    }
    const genshortId = shortId.generate()
    console.log(genshortId);
    await urlModel.create({
        shortId : genshortId,
        redirectUrl: body.url,
        visitHistory: []
    })
    return res.json({id: genshortId});
}

async function handleRedirectUrl(req, res){
    const shortId = req.params.shortId;
// const URL = await mongoose.model("url").findOne({ shortId });
// console.log(URL);
const entry = await urlModel.findOneAndUpdate({shortId},{
        $push: {
            visitHistory: {
                timestamp: Date.now()
            }
        }
    },{ new: true });
if (!entry) return res.status(400).send(" URL not found");
res.redirect(entry.redirectUrl);
}


async function handleGetAnalytics(req, res){
    const shortId = req.params.shortId;
    const result = await urlModel.findOne({shortId})
    console.log(result);
    return res.json({
        totalClick: result.visitHistory.length,
        analytics : result.visitHistory,
    });
}

async function getAllUrls(req, res){
    const allUrls = await urlModel.find({});
    return res.render("Home", { allUrls });
}

module.exports = {handleGenerateNewShortUrl, handleRedirectUrl, handleGetAnalytics};