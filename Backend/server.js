const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ Backend running on Amazon EKS");
});

app.post("/data", (req, res) => {
  res.json({
    message: "Data received successfully",
    data: req.body
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
