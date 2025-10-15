const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes"); // ✅ import route file

dotenv.config();

const app = express();
app.use(express.json()); // ✅ to parse JSON body

connectDB(); // ✅ connect MongoDB

// ✅ Base route for user API
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Server is running fine 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
