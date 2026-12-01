const express = require("express");

const router = express.Router();

const teachers = require("../data/teachers");

router.route("/teachers").get((req, res) => {
  res.status(200).json(teachers);
});

router.route("/teachers/:id").get((req, res) => {
  const id = req.params.id;

  if (!id) res.status(400).send("Invalid id!");
  else {
    const teacher = teachers.find((teacher) => teacher.id === id);
    if (!teacher) res.status(404).send("Teacher not found!");
    else res.status(200).json(teacher);
  }
});

module.exports = router;
