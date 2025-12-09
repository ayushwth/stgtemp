const express = require("express");
const User = require("../models/User");

const router = express.Router();

// CREATE USER
router.post("/", async (req, res) => {
    const { name, age } = req.body;
    const user = new User({ name, age });
    await user.save();
    res.json({ message: "User created", user });
});

// GET ALL USERS
router.get("/", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// GET USER BY ID
router.get("/:id", async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
});

// UPDATE USER
router.put("/:id", async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json({ message: "User updated", user });
});

// DELETE USER
router.delete("/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
});

module.exports = router;
