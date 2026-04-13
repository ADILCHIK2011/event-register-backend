const router = require("express").Router();
const User = require("../models/user.model.js");

router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = new User({ username, password });
    await user.save();
    res.status(201).json({ message: "Admin yaratildi" });
  } catch (e) {
    res.status(500).json({ message: "Xatolik", error: e.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Username yoki parol noto'g'ri" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Username yoki parol noto'g'ri" });
    }

    res.json({ message: "Kirish muvaffaqiyatli", username: user.username });
  } catch (e) {
    res.status(500).json({ message: "Xatolik", error: e.message });
  }
});

module.exports = router;