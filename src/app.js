const express = require("express");

const app = express();

// routes and route handlers

// GET user page data
app.get("/users", (req, res) => {
  res.send("User page");
});

// GET user page data by user id- dynamic param
app.get("/users/:userId", (req, res) => {
  res.send("User page by id");
});

// POST user page data by user id- dynamic param
app.post("/users/:userId", (req, res) => {
  res.send("Added user data by id");
});

// PUT user page data by user id- dynamic param
app.put("/users/:userId", (req, res) => {
  res.send("Updated user data by id");
});

// PATCH user page data by user id - dynamic param
app.patch("/users/:userId", (req, res) => {
  res.send("Updated user data by id");
});

// PATCH user page data by user id - dynamic param
app.delete("/users/:userId", (req, res) => {
  res.send("Deleted User data by id");
});

// GET profile page data by user id
// /users/101/profile
app.get("/users/:userId/profile", (req, res) => {
  console.log(req.params); // prints dynamic params value
  res.send("User profile page by user id");
});

// GET profile page data by user id and user name - multiple dynamic params
// /users/101/abc/profile
app.get("/users/:userId/:userName/profile", (req, res) => {
  console.log(req.params); // prints dynamic params values
  res.send("User profile page by user id and name");
});

// POST profile page data by user id
app.post("/users/:userId/profile", (req, res) => {
  res.send("POST User profile page by user id dynamic param");
});

// GET user page data with user id query params
// /users?userId=101
app.get("/users", (req, res) => {
  console.log(req.query);
  res.send("User page by id");
});

// valid in Express v4.*.* 
// Matches: /user and /users
// app.get("/users?", (req, res) => {
//   res.send("User or Users page");
// });

// Matches: /users, /userss, /usersss
// app.get("/users+", (req, res) => {
//   res.send("Matched users+");
// });

// to handle nested routes
// app.get("/users/*", (req, res) => {
//   res.send("User sub-route");
// });

// Express v5
// Matches: /user and /users
app.get(["/user", "/users"], (req, res) => {
  res.send("User or Users page");
});

// using regex
app.get(/^\/users?$/, (req, res) => {
  res.send("User or Users page");
});

// matches the route irrespective of HTTP methods
app.use("/users", (req, res) => {
  res.send("User page");
});

app.use("/users/:userId", (req, res) => {
  res.send("User page by id");
});

app.use("/users/profile", (req, res) => {
  res.send("User profile page");
});

app.use("/", (req, res) => {
  res.send("From dashboard");
});

app.listen(3000); // listens to this port
