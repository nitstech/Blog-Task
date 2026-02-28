const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./src/routes/auth");
const postRoutes = require("./src/routes/post");
const commentRoutes = require("./src/routes/comment");

const app = express();

app.use(cors());
app.use(express.json());

console.log("ENV VALUE: ",
    process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)

.then(() => console.log("DB connected"))
.catch(err => console.log(err));

app.use("/api/auth", authRoutes)
app.use("/api/posts", postRoutes)
app.use("/api/comments", commentRoutes)

module.exports = app;