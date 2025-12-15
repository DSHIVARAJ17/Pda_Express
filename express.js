import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.get("/users", (req, res) => {
  res.send("Fetched all users");
});

app.get("/users/:id", (req, res) => {
  res.send(`Fetched user with id ${req.params.id}`);
});

app.post("/users", (req, res) => {
  res.send("User created");
});

app.put("/users/:id", (req, res) => {
  res.send(`User with id ${req.params.id} replaced`);
});

app.patch("/users/:id", (req, res) => {
  res.send(`User with id ${req.params.id} updated partially`);
});

app.delete("/users/:id", (req, res) => {
  res.send(`User with id ${req.params.id} deleted`);
});

app.use("*", (req, res) => {
  res.send("Route not found");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server started");
});
