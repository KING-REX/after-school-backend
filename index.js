require("dotenv").config();

const express = require("express");
const PORT = process.env.PORT;

const app = express();

const cors = require("cors");
app.use(
  cors({
    origin: ["http://127.0.0.1:5500", "https://king-rex.github.io"],
  }),
);

const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

async function registerServer() {
  const { connectToMongoDB } = require("./helpers/connection");
  await connectToMongoDB();

  const morgan = require("morgan");
  app.use(morgan("dev")); //"dev" = shortcut for ":method :url :status :response-time ms - :res[content-length]" with color code indication

  app.use(express.json()); // to automatically parse request bodies

  const path = require("path");
  const imagesPath = path.resolve(__dirname, "public/images");

  const lessonRoutes = require("./routes/lessonRoutes");
  const orderRoutes = require("./routes/orderRoutes");
  const teacherRoutes = require("./routes/teacherRoutes");

  app.use("/", [lessonRoutes, orderRoutes, teacherRoutes]);
  app.get("/", (req, res) => {
    res.status(200).send("Server is up and running!");
  });
  app.use("/images", express.static(imagesPath));

  app.use((req, res) => {
    res.status(404).send("Page not found!");
  });

  app.listen(PORT, () => {
    console.log("Server is listening on port:", PORT);
  });
}

registerServer();
