const connect = require("./config/db")
const User = require("./models/user")
const bcrypt = require("bcryptjs")

const seed = async () => {
  await connect()

  const existing = await User.findOne({ email: "dan" })
  if (existing) {
    console.log("Seed user already exists, updating password...")
    existing.password = await bcrypt.hash("dan@123", 10)
    await existing.save()
  } else {
    const hashed = await bcrypt.hash("dan@123", 10)
    await User.create({ email: "dan", password: hashed })
    console.log("Seed user created: dan / dan@123")
  }

  process.exit(0)
}

seed().catch((err) => {
  console.error("Seed failed:", err)
  process.exit(1)
})
