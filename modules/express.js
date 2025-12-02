const express = require("express");
const UserModel = require("../src/modules/user.model.cjs");

const app = express();

app.use(express.json());

app.get("/home", (req, res) => {
  res.contentType("text/html");
  res.status(200).send("<h1>Home Page (usando Express)</h1>");
});

app.get("/users", async (rq, rs) => {
  try {
    const users = await UserModel.find({});

    rs.status(200).json(users)
  } catch (error) {
    rs.status(500).json({
      error: error.message
    })
  }
});

app.post("/users", async (rq, rs) => {
  try {
    const user = await UserModel.create(rq.body);
    rs.status(201).json(user);
  } catch (error) {
    rs.status(500).json({
      error: error.message
    })
  }
});

const port = 8080;

app.listen(port, () =>
  console.log(`Servidor On com Express! na porta localhost:${port}`)
);
