const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");

app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", require("./routes/index"));

app.use((req, res, next) => {
  const error = new Error("Request Nout Found");
  error.statusCode = 404;
  next(error);
});

app.use(require("./middlewares/errorHandler"));

module.exports = app;
