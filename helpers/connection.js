require("dotenv").config();

const { MongoClient } = require("mongodb");
let db;

const client = new MongoClient(process.env.MONGODB_URI);

async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("Successfully connected to MongoDB!");
    db = client.db("AfterSchoolData");
  } catch (error) {
    console.error("Error while connecting to mongodb:", error);
  }
}

function getDb() {
  if (!db) throw new Error("Database not initialized yet!");
  return db;
}

module.exports = { connectToMongoDB, getDb };
