const express = require("express");
require("dotenv").config({ path: "./.env" });
const app = require("./app");

app.listen(process.env.PORT, () => {
    console.log("Server running on port" + process.env.PORT);
});