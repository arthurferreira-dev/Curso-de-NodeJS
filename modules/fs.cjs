const fs = require("fs");
const path = require("path");

// Criar uma pasta

fs.mkdir(path.join(__dirname, "/test"), (error) => {
  if (error) {
    return console.log("Erro: ", error);
  }

  console.log("Pasta /test criada com sucesso!");
});

// Criar um arquivo [!precisa da pasta criada antes]
fs.writeFile(
  path.join(__dirname, "/test", "test.txt"),
  "Arquivo de Texto",
  (error) => {
    if (error) {
      return console.log("Error to create the archive txt: ", error);
    }

    console.log("Sucesso ao criar o /test/test.txt!");

    // Adicionar algo à um arquivo
    fs.appendFile(
      path.join(__dirname, "/test", "test.txt"),
      " v2.0",
      (error) => {
        if (error) {
          return console.log("Error to create the archive txt: ", error);
        }

        console.log("Sucesso ao modificar o /test/test.txt!");
      }
    );

    // Ler arquivo
    fs.readFile(
      path.join(__dirname, "/test", "test.txt"),
      "utf-8",
      (error, data) => {
        if (error) {
          console.log("Error to read this file: ", error);
        }

        console.log(`O arquivo test.txt tem esse conteúdo escrito: ${data}`);
      }
    );
  }
);