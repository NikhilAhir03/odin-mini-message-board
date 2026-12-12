const path = require("node:path");
const express = require("express");
const indexRouter = require("./routes/indexRouter");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

// Available in every view
app.locals.formatDate = (date) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short" }).format(date);

app.use("/", indexRouter);

app.use((req, res) => {
  res.status(404).render("404", { title: "Page not found" });
});

// Express 5 sends errors from async route handlers here too
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).render("error", { title: "Something went wrong" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Mini Message Board running at http://localhost:${PORT}`);
});
