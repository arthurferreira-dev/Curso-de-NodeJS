const express = require("express");
const UserModel = require('../src/modules/user.model.cjs')

const app = express();

app.get("/home", (req, res) => {
  res.contentType("text/html");
  res.status(200).send("<h1>Home Page (usando Express)<h1/>");
});

app.get("/users", (rq, rs) => {
  rs.contentType("application/json");
  const users = [
    { name: "John Doe", email: "johndoe@gmail.com" },
    { name: "Jane Doe", email: "janedoe@gmail.com" },
  ];
  rs.status(200).json(users)
});

app.post('/users', (rq, rs) => {
  const user = UserModel.create(rq.body);
  rs.status(201).json(user)
})

const port = 8080;

app.listen(port, () =>
  console.log(`Servidor On com Express! na porta localhost:${port}`)
);