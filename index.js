require("dotenv").config();

const express = require("express");
const PORT = process.env.PORT;

const app = express();

const cors = require("cors");
app.use(
  cors({
    origin: ["http://127.0.0.1:5500"],
  }),
);

const morgan = require("morgan");
app.use(morgan("dev")); //"dev" = shortcut for ":method :url :status :response-time ms - :res[content-length]" with color code indication

app.use(express.json()); // to automatically parse request bodies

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
connectToMongoDB();

const path = require("path");
const imagesPath = path.resolve(__dirname, "public/images");

const lessonRoutes = require("./routes/lessonRoutes");
const orderRoutes = require("./routes/orderRoutes");
const teacherRoutes = require("./routes/teacherRoutes");

app.use("/", [lessonRoutes, orderRoutes, teacherRoutes]);
app.use("/images", express.static(imagesPath));

app.use((req, res) => {
  res.status(404).send("Page not found!");
});

app.listen(PORT, () => {
  console.log("Server is listening on port:", PORT);
});
