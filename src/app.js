const config = require("./config");
require("./config/database");

const express = require("express");
const router = require("./routes");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(`/api`, router);

app.get("/", (req, res) => res.json({ message: "application is runnig " }));
app.listen(config.port, () => {
  console.log(`applications is runnig on http://localhost:${config.port}`);
});
