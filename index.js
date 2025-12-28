const express = require("express");
const fs = require("node:fs");
const app = express();
const port = 3000;

app.use(express.json());

//////////////////////////////////////////////////////////////
app.post("/user", (req, res) => {
  const newUser = req.body;

  try {
    const usersData = fs.readFileSync("users.json", "utf-8");
    const users = JSON.parse(usersData);

    const userExists = users.some((user) => user.email === newUser.email);

    if (userExists) {
      return res.status(400).json({ error: "Email already exists" });
    }

    users.push(newUser);
    fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
    res.status(201).json({ message: "User added successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//////////////////////////////////////////////////////////////
app.patch("/user/:id", (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;

  try {
    const usersData = fs.readFileSync("users2.json", "utf-8");
    const users = JSON.parse(usersData);

    const userToUpdate = users.find((user) => user.id == id);
    if (!userToUpdate) {
      return res.status(404).json({ error: "User not found" });
    }

    Object.assign(userToUpdate, updatedData);
    fs.writeFileSync("users2.json", JSON.stringify(users, null, 2));

    res.json({ message: "User updated successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//////////////////////////////////////////////////////////////
app.delete("/user/:id", (req, res) => {
  const { id } = req.params;

  try {
    const usersData = fs.readFileSync("users2.json", "utf-8");
    let users = JSON.parse(usersData);

    const originalLength = users.length;
    users = users.filter((user) => user.id != id);

    if (users.length === originalLength) {
      return res.status(404).json({ error: "User not found" });
    }

    fs.writeFileSync("users2.json", JSON.stringify(users, null, 2));
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//////////////////////////////////////////////////////////////
app.get("/user", (req, res) => {
  try {
    const usersData = fs.readFileSync("users.json", "utf-8");
    const users = JSON.parse(usersData);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//////////////////////////////////////////////////////////////
app.get("/user/getByName", (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: "Name query parameter is required" });
  }

  try {
    const usersData = fs.readFileSync("users.json", "utf-8");
    const users = JSON.parse(usersData);

    const user = users.find((user) => user.name === name);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//////////////////////////////////////////////////////////////
app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.minAge);

  if (isNaN(minAge)) {
    return res
      .status(400)
      .json({ error: "minAge query parameter is required" });
  }

  try {
    const usersData = fs.readFileSync("users.json", "utf-8");
    const users = JSON.parse(usersData);

    const filteredUsers = users.filter((user) => user.age >= minAge);
    res.json(filteredUsers);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//////////////////////////////////////////////////////////////
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
