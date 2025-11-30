const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    await mongoose.connect(
    `mongodb+srv://tutudacosta996_db_user:${process.env.database_password}@cursonodejs2022.uwvewfz.mongodb.net/?appName=CursoNodeJs2022`,
    (error) => {
      if (error) {
        return console.log("Error to connected from the database! ", error);
      }

      return console.log("Sucess to connect with database!");
    }
  );
  } catch (error) {
    return console.log("Sucess to connect with database!");
  }
};

module.exports = connectToDB;