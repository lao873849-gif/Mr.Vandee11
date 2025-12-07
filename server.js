const express = require("express");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// หน้าหลัก
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkodder application." });
});

// เพิ่มเส้นทางจาก routes
require("./app/routes/product.route.js")(app);

// เริ่มเซิร์ฟเวอร์
app.listen(3000, () => {
  console.log("Server is running on port 3000.");
});