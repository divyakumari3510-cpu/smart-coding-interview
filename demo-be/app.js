var express = require("express");
var mongoose = require("mongoose");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const cors = require("cors");

var usersRouter = require("./routes/users");
var adminRouter = require("./routes/admin");
var companyRouter = require("./routes/company");
var candidateRouter = require("./routes/candidate");
var codeRouter = require("./routes/code");
var notificationRouter = require("./routes/notification");

var app = express();

/* ===== CORS ===== */
app.use(cors({
  origin: "http://localhost:8080",
  credentials: true
}));
app.options("*", cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger("dev"));
app.use(cookieParser());

/* ===== MongoDB (FIXED) ===== */
mongoose.connect("mongodb://127.0.0.1:27017/demoDB")
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

/* ===== Routes ===== */
app.use("/users", usersRouter);
app.use("/api/admin", adminRouter);
app.use("/api/company", companyRouter);
app.use("/api/candidate", candidateRouter);
app.use("/api/code", codeRouter);
app.use("/api/notification", notificationRouter);

app.get("/", (req, res) => {
  res.json({ message: "Smart Coding Interview Platform Running" });
});

module.exports = app;