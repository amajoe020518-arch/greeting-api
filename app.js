const express = require("express")
const app = express();

app.get("/greet", (req, res) => {
  res.json({ greeting: "Hello " + req.query.name});
});

app.listen(3000);
