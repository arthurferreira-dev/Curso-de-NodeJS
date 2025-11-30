class Person {
  constructor(name) {
    this.name = name;
  }

  sayName() {
    return `Olá ${this.name} seja bem-vindo(a)!`;
  }
}

module.exports = {
  Person,
};