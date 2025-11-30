# O que é o NodeJS?

* Ele é um ambiente que permite a execução de código JavaScript **fora de um navegador**
* Ele utiliza a **V8 Engine** (mesmo motor utilizado pelo Chrome)
* Ele é utilizado para construir APIs (back-end)

## Como ele funciona?

* O Node possui apenas um núcleo (single threaded)
* Suportando várias operações simultâneas (non-blocking)

<img width="165" src="assets/nodejs-how-work.png"></img>

## Vantagens do Node

* Ótima uso de memória (baixo custo)
* Harmonia com front-end (ambas utilizam JS)
* Ele é muito rápido, simples e escalável
* Tem uma presença extremamente grande no mercado

## Módulos no NodeJS

* Podemos criar nossos próprios módulos (nossos arquivos) e importá-los
* O Node já vem com móduloes pré-instalados (path, fs, http, etc);
* Para importar um módulo, utilizamos o CommonJS:

```javascript
const path = require('path');
const myArchive = require('./MyArchive.js');
```

### NPM - Node Package Manager

* Podemos instalar módulos de terceiros com o NPM
* Esses módulos são armazenados em uma pasta chamado "*node_modules*"
* Um arquivo chamado "**package.json**" lista todos os módulos instalados