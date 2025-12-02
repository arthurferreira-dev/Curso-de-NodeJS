const mongoose = require("mongoose");

const connectToDB = async () => {
  try {
    const DB_PASS = process.env.DB_PASSWORD

    await mongoose.connect(
      `mongodb+srv://tutudacosta996_db_user:${encodeURIComponent(DB_PASS)}@cursonodejs2022.uwvewfz.mongodb.net/CursoNodeJs2022`
    );
  } catch (error) {
    console.log("❌ Erro no MongoDB:", error);
  }
};

module.exports = connectToDB;