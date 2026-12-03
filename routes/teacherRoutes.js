const { getDb } = require("../helpers/connection");

const express = require("express");
const router = express.Router();

// const teachers = require("../data/teachers");

router.route("/teachers").get(async (req, res) => {
  try {
    const db = getDb();
    const teachersCollection = db.collection("teachers");
    const teachers = await teachersCollection.find().toArray();
    console.log("Collection name in route [" + req.url + "]:", teachersCollection.collectionName);

    res.status(200).json(teachers);
  } catch (error) {
    console.error("Error getting teachers:", error);
    res.status(500).send("Internal server error!");
  }
});

router.route("/teachers/:id").get(async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
      res.status(400).send("Invalid id");
      return;
    }

    const db = getDb();
    const teachersCollection = db.collection("teachers");
    console.log("Collection name in route [" + req.url + "]:", teachersCollection.collectionName);

    // const teacher = teachers.find((teacher) => teacher.id === id);
    const teacher = await teachersCollection.findOne({ id });
    if (!teacher) {
      res.status(404).send("Teacher not found!");
      return;
    }
    res.status(200).json(teacher);
  } catch (error) {
    console.error("Error getting teacher:", error);
    res.status(500).send("Internal server error!");
  }
});

module.exports = router;
