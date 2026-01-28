const express = require("express");
const fs = require("fs");
const path = require("path");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 8000;

const mockFilePath = path.join(__dirname, "MOCK_DATA.json");

// middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

/* ===================== ROUTES ===================== */

// GET all users
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// CREATE user (POST jaisa hi pattern)
app.post("/api/users", (req, res) => {
  const body = req.body;

  if (!body.first_name || !body.email) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const newUser = {
    id: users.length + 1,
    ...body,
  };

  const newUsersArray = [...users, newUser];

  fs.writeFile(mockFilePath, JSON.stringify(newUsersArray, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ status: "error" });
    }

    return res.status(201).json({
      status: "success",
      data: newUser,
    });
  });
});

// GET / UPDATE / DELETE by id
app
  .route("/api/users/:id")

  // GET user by id (URL se id)
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((u) => u.id === id);

    if (!user) {
      return res.status(404).json({ status: "User not found" });
    }

    return res.json(user);
  })

  // DELETE user (new array bana ke)
  .delete((req, res) => {
    const id = Number(req.params.id);

    const userExists = users.some((u) => u.id === id);

    if (!userExists) {
      return res.status(404).json({ status: "User not found" });
    }

    const newUsersArray = users.filter((u) => u.id !== id);

    fs.writeFile(
      mockFilePath,
      JSON.stringify(newUsersArray, null, 2),
      (err) => {
        if (err) {
          return res.status(500).json({ status: "error" });
        }

        return res.json({ status: "user deleted successfully" });
      },
    );
  });

app.patch("api/users/:id", (err, res) => {
  const id = Number(req.params.id);
  const body = req.body;

  const userIndex = users.findIndex((u) => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ status: "User not found" });
  }

  const updatedUser = {
    ...users[userIndex],
    ...body,
  };

  const newUsersArray = users.map(
    (user) => (user.id === id ? updatedUser : user),
    //console.log(newUsersArray),
  );
  console.log(newUsersArray);

  fs.writeFile(mockFilePath, JSON.stringify(newUsersArray, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ status: "error" });
    }

    return res.status(200).json({
      status: "success",
      data: updatedUser,
    });
  });
});

// server start
app.listen(PORT, () => {
  console.log(`✅ Server started at http://localhost:${PORT}`);
});
