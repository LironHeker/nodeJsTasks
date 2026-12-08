// מגישים: לירון חקר + אלכס דובבוש
const express = require("express");

const app = express();
const port = 3000;

const logger = (req, res, next) => {
  const date = new Date().toLocaleString("sv-SE");
  console.log(`[${req.method}] ${req.path} - ${date}`);
  next();
};

app.use(logger);

const authMiddleware = (req, res, next) => {
  if (req.query.user !== "admin") {
    return res.status(403).send("Access Denied.");
  }
  console.log("User authorized");
  next();
};

app.get("/admin", authMiddleware, (req, res) => {
  res.send("Welcome to the Admin Page!");
});

app.get("/", (req, res) => {
  res.send("Welcome to the Home Page!");
});

app.get("/public", (req, res) => {
  res.send("This is a public page.");
});

app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
