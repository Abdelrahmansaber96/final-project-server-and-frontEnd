require("dotenv").config();
const cors = require("cors");
const express = require("express");
const multer = require("multer");
const path = require("path");
const mongoose = require("mongoose");

const userRoute = require("./routes/userRoute");
const propertiesRoute = require("./routes/propertyRoute");
const dealsRoute = require("./routes/dealRoute");
const contractsRoute = require("./routes/contractRoute");
const paymentsRoute = require("./routes/paymentsRoute");

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors()); // ✅ هنا

// MongoDB connection
async function main() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(" MongoDB connected");
  } catch (err) {
    console.error(" DB connection error:", err.message);
  }
}
main();

// Routes
app.use("/users", userRoute);
app.use("/properties", propertiesRoute);
app.use("/deals", dealsRoute);
app.use("/contracts", contractsRoute);
app.use("/payments", paymentsRoute);

// File upload config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

app.post("/upload", upload.single("myfile"), (req, res) => {
  res.json({ message: "File uploaded successfully", file: req.file });
});

app.use("/uploads", express.static("uploads"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(` Server is running on port ${PORT}`);
});
//"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4ZTAxM2I0YjFjN2YwMTg3YzJmZjhlMCIsInJvbGUiOiJidXllciIsImVtYWlsIjoicnlhZEBleGFtcGxlLmNvbSIsImlhdCI6MTc1OTUxNjA1OCwiZXhwIjoxNzYwMTIwODU4fQ.0ueHs13m-Nt6z1tJfDSTi4cv7zf2VEg2XBe2WP62Ht0"
