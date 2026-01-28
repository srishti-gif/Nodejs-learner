const users = require("./MOCK_DATA (1).json");
const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 8000;

// GET all users
app.get("/users", (req, res) => {
  let html = `
    <html>
      <head>
        <title>Users</title>
        <style>
          .card {
            box-shadow: 5px 5px 10px gray;
            margin: 5px;
            padding:5px;
          }
        </style>
      </head>

      <body>
        <h1>Users List</h1>
  `;

  users.forEach((user) => {
    html += `
      <div class="card">
        <h3>${user.first_name} ${user.last_name}</h3>
        <p>Email: ${user.email}</p>
        <p>Gender: ${user.gender}</p>
        <p>job_title : ${user.job_title}</p>
        <p>id : ${user.id}</p>
      </div>
    `;
  });

  html += `
      </body>
    </html>
  `;

  res.send(html);
});

app.listen(PORT, () => {
  console.log(`✅ Server started at http://localhost:${PORT}`);
});
