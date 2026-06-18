const express = require("express")
const app = express()
const port = 4000
const connect = require("./config/db")
const User = require("./models/user")
const Event = require("./models/event")
const Book = require("./models/book")
const cors = require("cors")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me"

connect()
app.use(cors())
app.use(express.json())

// auth
app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body
    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: "Email already in use" })
    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ email, password: hashed })
    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: "7d" })
    res.status(201).json({ message: "registered", token, user: { id: user._id, email: user.email } })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user) return res.status(400).json({ message: "Invalid credentials" })
    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(400).json({ message: "Invalid credentials" })
    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: "7d" })
    res.json({ message: "logged in", token, user: { id: user._id, email: user.email } })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

// --- user crud ---

app.post("/user", async (req, res) => {
  try {
    const { email, password } = req.body
    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ email, password: hashed })
    res.status(201).json({ message: "user created", user: { id: user._id, email: user.email } })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

app.get("/users", async (req, res) => {
  const users = await User.find()
  res.status(200).json({ message: "users retrieved", users })
})

app.get("/user/:id", async (req, res) => {
  const user = await User.findById(req.params.id)
  if (!user) return res.status(404).json({ message: "not found" })
  res.json({ message: "ok", user })
})

app.put("/user/:id", async (req, res) => {
  const { email, password } = req.body
  const update = {}
  if (email) update.email = email
  if (password) update.password = await bcrypt.hash(password, 10)
  const user = await User.findByIdAndUpdate(req.params.id, update, { new: true })
  res.status(200).json({ message: "updated", user: { id: user._id, email: user.email } })
})

app.delete("/user/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id)
  res.status(200).json({ message: "deleted" })
})

// --- event crud ---

app.post("/event", async (req, res) => {
  const { name, title, date } = req.body
  const event = await Event.create({ name, title, date })
  res.status(201).json({ message: "event created", event })
})

app.get("/events", async (req, res) => {
  const events = await Event.find()
  res.status(200).json({ message: "retrieved", events })
})

app.get("/event/:id", async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) return res.status(404).json({ message: "not found" })
  res.json({ message: "ok", event })
})

app.put("/event/:id", async (req, res) => {
  const { name, title, date } = req.body
  const event = await Event.findByIdAndUpdate(req.params.id, { name, title, date }, { new: true })
  res.status(200).json({ message: "updated", event })
})

app.delete("/event/:id", async (req, res) => {
  await Event.findByIdAndDelete(req.params.id)
  res.status(200).json({ message: "deleted" })
})

// --- book crud ---

app.post("/book", async (req, res) => {
  const { time, location, date } = req.body
  const book = await Book.create({ time, location, date })
  res.status(201).json({ message: "created", book })
})

app.get("/books", async (req, res) => {
  const books = await Book.find()
  res.status(200).json({ message: "retrieved", books })
})

app.get("/book/:id", async (req, res) => {
  const book = await Book.findById(req.params.id)
  if (!book) return res.status(404).json({ message: "not found" })
  res.json({ message: "ok", book })
})

app.put("/book/:id", async (req, res) => {
  const { time, location, date } = req.body
  const book = await Book.findByIdAndUpdate(req.params.id, { time, location, date }, { new: true })
  res.status(200).json({ message: "updated", book })
})

app.delete("/book/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id)
  res.status(200).json({ message: "deleted" })
})

app.listen(port, () => {
  console.log("server running on port", port)
})
