const path = require("path");

// Basename = nome do arquivo
console.log(path.basename(__filename))

// Nome do diretório atual
console.log(path.dirname(__filename))

// Extensão do arquivo
console.log(path.extname(__filename))

// Criando objeto path
console.log(path.parse(__filename))

// Junta caminhos de arquivos
console.log(path.join(__dirname, 'teste'))