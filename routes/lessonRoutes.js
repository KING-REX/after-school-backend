const express = require("express");
const router = express.Router();
const { z } = require("zod");
const { getDb } = require("../helpers/connection");
// const teachers = require("../data/teachers");

const createLessonSchema = z.object({
  subject: z.string().trim(),
  location: z.string().trim(),
  price: z.coerce.number().positive(),
  slots_available: z.coerce.number(),
  image: z
    .object({
      url: z.string().trim().nullable(),
      alt: z.string().trim(),
    })
    .optional(),
  teacherId: z.coerce.number().int().positive(),
});

const editLessonSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  subject: z.string().trim().optional(),
  location: z.string().trim().optional(),
  price: z.coerce.number().positive().optional(),
  slots_available: z.coerce.number().optional(),
  image: z
    .object({
      url: z.string().trim().nullable(),
      alt: z.string().trim(),
    })
    .optional(),
  teacherId: z.coerce.number().int().positive().optional(),
});

const editMultipleLessonsSchema = z.array(
  z
    .object({
      id: z.coerce.number().int().positive(),
      subject: z.string().trim().optional(),
      location: z.string().trim().optional(),
      price: z.coerce.number().positive().optional(),
      slots_available: z.coerce.number().optional(),
      image: z
        .object({
          url: z.string().trim().nullable(),
          alt: z.string().trim(),
        })
        .optional(),
      teacherId: z.coerce.number().int().positive().optional(),
    })
    .optional(),
);

/** @type {import("../types/entities").Lesson[]} */
// const lessons = require("../data/lessons");
const validateRequestBody = require("../middlewares/validateRequestBody");

router
  .route("/lessons")
  .get(async (req, res) => {
    try {
      const db = getDb();
      const lessonsCollection = db.collection("lessons");
      const lessons = await lessonsCollection.find().toArray();
      console.log("Collection name in route [" + req.url + "]:", lessonsCollection.collectionName);
      res.status(200).json(lessons);
    } catch (error) {
      console.error("Error getting lessons:", error);
      res.status(500).send("Internal server error!");
    }
  })
  .post(validateRequestBody(createLessonSchema), async (req, res) => {
    try {
      const db = getDb();
      const lessonsCollection = db.collection("lessons");
      // const lessons = await lessonsCollection.find().toArray();
      console.log("Collection name in route [" + req.url + "]:", lessonsCollection.collectionName);

      /** @type {import("../types/entities").Lesson} */
      const lessonParam = req.body;

      /** @type {import("../types/entities").Lesson} */
      const newLesson = {};

      const length = await lessonsCollection.countDocuments();

      newLesson.id = length + 1;
      newLesson.subject = lessonParam.subject;
      newLesson.location = lessonParam.location;
      newLesson.price = lessonParam.price;
      if (lessonParam.image) {
        newLesson.image = {
          url: lessonParam.image.url,
          alt: lessonParam.image.alt,
        };
      }
      newLesson.slots_available = lessonParam.slots_available;
      newLesson.teacherId = lessonParam.teacherId;
      // TODO: This should be an add operation!
      const insertResult = lessonsCollection.insertOne(newLesson);
      // lessons.push(newLesson);
      res.status(201).json({ _id: insertResult.insertedId, ...newLesson });
    } catch (error) {
      console.error("Error creating lesson:", error);
      res.status(500).send("Internal server error!");
    }
  })
  .put(validateRequestBody(editMultipleLessonsSchema), async (req, res) => {
    try {
      const db = getDb();
      const lessonsCollection = db.collection("lessons");
      // const lessons = await lessonsCollection.find().toArray();
      console.log("Collection name in route [" + req.url + "]:", lessonsCollection.collectionName);

      console.log("Edit multiple lessons body:");
      console.log(req.body);
      /** @type {import("../types/entities").Lesson[]} */
      const lessonsToBeEdited = req.body;
      lessonsToBeEdited.forEach(async (lessonToBeEdited) => {
        // const index = lessons.findIndex((lesson) => lesson.id === lessonToBeEdited.id);
        // if (index === -1) {
        //   res.status(404).send("Lesson with id:" + index + ", not found");
        //   return;
        // }

        const existingLesson = await lessonsCollection.findOne({ id: lessonToBeEdited.id });
        console.log("Existing lesson:");
        console.log(existingLesson);
        if (!existingLesson) {
          res.status(404).send("Lesson with id:" + index + ", not found");
          return;
        }
        // const existingLesson = lessons[index];
        // console.log("Lesson before edit:");
        // console.log(existingLesson);
        const lessonEdit = {};
        lessonEdit.id = existingLesson.id;
        lessonEdit.subject = lessonToBeEdited.subject ?? existingLesson.subject;
        lessonEdit.teacherId = lessonToBeEdited.teacherId ?? existingLesson.teacherId;
        lessonEdit.location = lessonToBeEdited.location ?? existingLesson.location;
        lessonEdit.price = lessonToBeEdited.price ?? existingLesson.price;
        if (lessonToBeEdited.image) {
          lessonEdit.image = {
            url: lessonToBeEdited.image.url ?? existingLesson.image.url,
            alt: lessonToBeEdited.image.alt ?? existingLesson.image.alt,
          };
        } else {
          lessonEdit.image = {
            url: existingLesson.image.url,
            alt: existingLesson.image.alt,
          };
        }
        lessonEdit.slots_available = lessonToBeEdited.slots_available ?? existingLesson.slots_available;
        // console.log("Lesson to be edited slots available:", lessonToBeEdited.slots_available);
        // console.log("Lesson after edit:");
        // console.log(lessonEdit);
        const updatedLesson = lessonsCollection.findOneAndUpdate({ id: lessonToBeEdited.id }, { $set: lessonEdit }, { returnDocument: "after" });
      });
      res.status(200).send("Operation successful");
    } catch (error) {
      console.error("Error updating lessons:", error);
      res.status(500).send("Internal server error!");
    }
  });

router.route("/lessons/search").get(async (req, res) => {
  try {
    if (!searchQuery) {
      res.status(400).send("No search parameters passed.");
      return;
    }

    const db = getDb();
    const lessonsCollection = db.collection("lessons");
    const lessons = await lessonsCollection.find().toArray();
    const teachersCollection = db.collection("teachers");
    const teachers = await teachersCollection.find().toArray();
    console.log("Collection names in route [" + req.url + "]:", lessons.collectionName, "|", teachersCollection.collectionName);

    console.log("Query:");
    console.log(req.query);
    const searchQuery = req.query.q;
    console.log("SearchQuery:", searchQuery);

    const filteredLessons = lessons.filter((lesson) => {
      const existsInSubject = lesson.subject.toLowerCase().includes(searchQuery.toLowerCase());
      const existsInLocation = lesson.location.toLowerCase().includes(searchQuery.toLowerCase());
      const existsInPrice = new String(lesson.price).toLowerCase().includes(searchQuery.toLowerCase());
      const existsInSlotsAvailable = new String(lesson.slots_available).toLowerCase().includes(searchQuery.toLowerCase());

      const existingTeacher = teachers.find((teacher) => {
        const existsInFirstName = teacher.first_name.toLowerCase().includes(searchQuery.toLowerCase());
        // if (existsInFirstName) console.log("Exists in first name...");
        const existsInLastName = teacher.last_name.toLowerCase().includes(searchQuery.toLowerCase());
        // if (existsInLastName) console.log("Exists in last name...");
        const existsInFullName = (teacher.first_name + " " + teacher.last_name).toLowerCase().includes(searchQuery.toLowerCase());
        // if (existsInFullName) console.log("Exists in full name...");
        return existsInFirstName || existsInLastName || existsInFullName;
      });

      const existsInTeacher = existingTeacher ? existingTeacher.id === lesson.teacherId : false;

      return existsInSubject || existsInTeacher || existsInLocation || existsInPrice || existsInSlotsAvailable;
    });

    if (filteredLessons.length === 0) {
      res.status(404).send("Lesson not found!");
      return;
    }

    res.status(200).json(filteredLessons);
  } catch (error) {
    console.error("Error getting database name:", error);
    res.status(500).send("Internal server error!");
  }
});

router
  .route("/lessons/:id")
  .get(async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
        res.status(400).send("Invalid id");
        return;
      }

      const db = getDb();
      const lessonsCollection = db.collection("lessons");
      console.log("Collection name in route [" + req.url + "]:", lessonsCollection.collectionName);

      const lesson = await lessonsCollection.findOne({ id });
      // const lesson = lessons.find((lesson) => lesson.id === id);
      if (!lesson) {
        res.status(404).send("Lesson not found!");
        return;
      }
      res.status(200).json(lesson);
    } catch (error) {
      console.error("Error getting lesson:", error);
      res.status(500).send("Internal server error!");
    }
  })
  .put(validateRequestBody(editLessonSchema), async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
        res.status(400).send("Invalid id");
        return;
      }

      const db = getDb();
      const lessonsCollection = db.collection("lessons");
      console.log("Collection name in route [" + req.url + "]:", lessonsCollection.collectionName);

      // const lesson = lessons.find((lesson) => lesson.id === id);
      const lesson = await lessonsCollection.findOne({ id });
      if (!lesson) {
        res.status(404).send("Lesson not found!");
        return;
      }

      /** @type {import("../types/entities").Lesson} */
      const lessonUpdate = req.body;

      /** @type {import("../types/entities").Lesson} */
      let newLesson = {};

      newLesson.id = lesson.id;
      newLesson.subject = lessonUpdate.subject ?? lesson.subject;
      newLesson.location = lessonUpdate.location ?? lesson.location;
      newLesson.price = lessonUpdate.price ?? lesson.price;
      if (lessonUpdate.image) {
        newLesson.image = {
          url: lessonUpdate.image.url ?? lesson.image.url,
          alt: lessonUpdate.image.alt ?? lesson.image.alt,
        };
      } else {
        newLesson.image = {
          url: lesson.image.url,
          alt: lesson.image.alt,
        };
      }
      newLesson.slots_available = lessonUpdate.slots_available ?? lesson.slots_available;

      const updatedLesson = await lessonsCollection.findOneAndUpdate({ id }, { $set: newLesson }, { returnDocument: "after" });
      // lessons[lesson.id] = newLesson;
      res.status(200).send("Operation successful");
    } catch (error) {
      console.error("Error updating lesson:", error);
      res.status(500).send("Internal server error!");
    }
  })
  .delete(async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
        res.status(400).send("Invalid id");
      }

      const db = getDb();
      const lessonsCollection = db.collection("lessons");
      console.log("Collection name in route [" + req.url + "]:", lessonsCollection.collectionName);

      const lesson = await lessonsCollection.findOne({ id });
      if (!lesson) {
        res.status(404).send("Lesson not found!");
        return;
      }

      // const lessonId = lessons.findIndex((lesson) => lesson.id === id);
      // if (lessonId === -1) res.status(404).send("Lesson not found!");
      // lessons.splice(lessonId, 1);

      const deletedLesson = await lessonsCollection.findOneAndDelete({ id });

      res.status(200).send("Operation successful");
    } catch (error) {
      console.error("Error deleting lesson:", error);
      res.status(500).send("Internal server error!");
    }
  });

module.exports = router;
