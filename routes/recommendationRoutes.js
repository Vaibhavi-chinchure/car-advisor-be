const express = require("express");
const router = express.Router();

const {
  getRecommendations
} = require("../services/recommendationService");

router.post("/recommendations", (req, res) => {
  const data = getRecommendations(req.body);
  res.json(data);
});

module.exports = router;