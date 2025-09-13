const express = require("express");
const router = express.Router();
const { readUsers } = require("../data/user.json");

router.post("/login", (req, res) => {
  console.log("BODY:", req.body);
  const { email, password } = req.body;

  if (email === "test@mail.com" && password === "1234") {
    return res.json({ message: "OK", user: { email } });
  } else {
    return res.status(401).json({ message: "Identifiants invalides" });
  }
});

module.exports = router;
