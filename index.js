/* 
    const { Person } = require("./person.cjs");
    const person = new Person("Arthur");

    console.log(person.sayName());
*/

// Métodos do Módulo Path
//require('./modules/path.cjs');

// Métodos do Módulo Fs
//require('./modules/fs.cjs');

// Métodos do Módulo Http
//require('./modules/http.cjs');


const dotenv = require("dotenv");
const connectDB = require("./src/db/connect.cjs");

dotenv.config();
connectDB();

// Usando Express do que Http
require('./modules/express');