require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./Database/db");
const PORT = Number(process.env.PORT) || 9091;

// route f
const UserRoute = require("./Routes/user_route");
const StudentRoute = require("./Routes/student_route");
const StudentInfoRoute = require("./Routes/student_info_route");

// Middleware
app.use(cors());
app.use(express.json());
app.use("/user", UserRoute);
app.use("/student", StudentRoute);
app.use("/studentInfo", StudentInfoRoute);
app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));
app.use((req, res) => {
  res.status(404).json({ message: `API route not found: ${req.method} ${req.originalUrl}` });
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Server could not start because MongoDB is unavailable:", err.message);
    process.exit(1);
  });
