const http = require("http");
const port = 8080; // Definindo a porta de entrada

const server = http.createServer((requestion, response) => {
  if (requestion.url === "/home") {
    response.writeHead(200, { "content-type": "text/html" }); // Status: OK
    response.end("<h1>Home Page</h1>");
  }

  if (requestion.url === "/users") {
    const users = [
      { name: "John Doe", email: "johndoe@gmail.com" },
      { name: "Jane Doe", email: "janedoe@gmail.com" },
    ];
    response.writeHead(200, { "content-type": "application/json" })
    response.end(JSON.stringify(users));
  }
});

// Inicialização do servidor
server.listen(port, () =>
  console.log(`Servidor Online, Rodando na sua porta localhost:${port}`)
);