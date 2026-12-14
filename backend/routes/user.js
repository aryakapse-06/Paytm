const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const { User } = require("../db");
const authMiddleware = require("../middleware/auth");

const router = express.Router();
const name = z.string().trim().min(1);
const password = z.string().min(1).refine(value => Buffer.byteLength(value) <= 72);
const credentials = z.object({ username: name, password });
const signup = credentials.extend({ firstName: name, lastName: name });
const updates = signup.omit({ username: true }).partial().strict();

// Accept the original userName spelling and store it as username.
function parseUser(schema, body) {
  return schema.safeParse({ ...body, username: body?.username ?? body?.userName });
}

router.post("/signup", async (req, res) => {
  const result = parseUser(signup, req.body);
  if (!result.success) return res.status(400).json({ message: "Invalid signup details" });

  try {
    const data = result.data;
    const user = await User.create({
      ...data,
      password: await bcrypt.hash(data.password, 10)
    });
    res.status(201).json({ message: "User created successfully", userId: user._id });
  } catch (error) {
    // The unique username index also handles simultaneous signups.
    if (error.code === 11000) {
      return res.status(409).json({ message: "Username already exists" });
    }
    res.status(500).json({ message: "Error while signing up" });
  }
});

router.post("/signin", async (req, res) => {
  const result = parseUser(credentials, req.body);
  if (!result.success) return res.status(400).json({ message: "Invalid signin details" });

  try {
    const { username, password } = result.data;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ message: "Signin successful", token });
  } catch {
    res.status(500).json({ message: "Error while signing in" });
  }
});

router.put("/update", authMiddleware, async (req, res) => {
  const result = updates.safeParse(req.body);
  if (!result.success || !Object.keys(result.data).length) {
    return res.status(400).json({ message: "Provide a valid firstName, lastName or password" });
  }

  try {
    const data = result.data;
    if (data.password) data.password = await bcrypt.hash(data.password, 10);
    const user = await User.findByIdAndUpdate(req.userId, { $set: data }, { runValidators: true });
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "User updated successfully" });
  } catch {
    res.status(500).json({ message: "Error while updating user" });
  }
});

module.exports = router;
