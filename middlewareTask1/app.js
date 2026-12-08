// מגישים: לירון חקר + אלכס דובבוש
const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const port = 3000;

const hello1Middleware = (req, res, next) => {
  res.setHeader("Content-Type", "text/html");
  res.write("<p>Hello1</p>");
  next();
};

const hello2Middleware = (req, res, next) => {
  res.write("<p>Hello2</p>");
  next();
};

app.use(hello1Middleware);
app.use(hello2Middleware);

app.use("/users", (req, res) => {
  res.end(fs.readFileSync(path.join(__dirname, "users.html")));
});

app.use((req, res) => {
  res.end(fs.readFileSync(path.join(__dirname, "home.html")));
});

// Start the server
app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
