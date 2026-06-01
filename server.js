const express = require("express");
const cors = require("cors");

const recommendationRoutes = require("./routes/recommendationRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", recommendationRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});