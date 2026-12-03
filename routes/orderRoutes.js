const express = require("express");
const router = express.Router();
const { z } = require("zod");
const { getDb } = require("../helpers/connection");

const createOrderSchema = z.object({
  name: z.string().trim(),
  phone_num: z.coerce.number(),
  // lesson_ids: z.array(z.string().trim()),
  slots_purchased_per_lesson: z.array(z.object({ id: z.coerce.number(), slots_purchased: z.coerce.number().default(1) })),
  // total_amount: z.coerce.number().optional(), // should be derived not passed
});

const editOrderSchema = z.object({
  id: z.coerce.number().int().positive().optional(),
  name: z.string().trim().optional(),
  phone_num: z.coerce.number().optional(),
  // lesson_ids: z.array(z.string().trim()).optional(),
  slots_purchased_per_lesson: z.array(z.object({ id: z.coerce.number().optional(), slots_purchased: z.coerce.number().optional() }).optional()).optional(),
  // total_amount: z.coerce.number().optional(),
});

/** @type {import("../types/entities").Order[]} */
// const orders = require("../data/orders");
const validateRequestBody = require("../middlewares/validateRequestBody");

const resolveOrderTotalAmount = (order) => {
  let total_amount = 0;
  // total_amount += [].map(slots_purchased_per_lesson => slots_purchased_per_lesson.lesson)
};

router
  .route("/orders")
  .get(async (req, res) => {
    try {
      const db = getDb();
      const ordersCollection = db.collection("orders");
      const orders = await ordersCollection.find().toArray();
      console.log("Collection name in route [" + req.url + "]:", ordersCollection.collectionName);

      res.status(200).json(orders);
    } catch (error) {
      console.error("Error getting database name:", error);
      res.status(500).send("Internal server error!");
    }
  })
  .post(validateRequestBody(createOrderSchema), async (req, res) => {
    try {
      const db = getDb();
      const ordersCollection = db.collection("orders");
      // const orders = await ordersCollection.find().toArray();
      console.log("Collection name in route [" + req.url + "]:", ordersCollection.collectionName);

      // console.log("Create order body:");
      // console.log(req.body);
      /** @type {import("../types/entities").Order} */
      const orderParam = req.body;

      /** @type {import("../types/entities").Order} */
      const newOrder = {};

      const length = await ordersCollection.countDocuments();

      newOrder.id = length; //length is the index of the next element to be added
      newOrder.name = orderParam.name;
      newOrder.phone_num = orderParam.phone_num;
      newOrder.slots_purchased_per_lesson = orderParam.slots_purchased_per_lesson;
      // newOrder.total_amount = resolveOrderTotalAmount(orderParam); // this should be derived not passed
      // orders.push(newOrder);
      const insertResult = await ordersCollection.insertOne(newOrder);
      res.status(201).json({ _id: insertResult.insertedId, ...newOrder });
    } catch (error) {
      console.error("Error getting database name:", error);
      res.status(500).send("Internal server error!");
    }
  });

router
  .route("/orders/:id")
  .get(async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
        res.status(400).send("Invalid id");
        return;
      }

      const db = getDb();
      const ordersCollection = db.collection("orders");
      console.log("Collection name in route [" + req.url + "]:", ordersCollection.collectionName);

      // const order = orders.find((order) => order.id === id);
      const order = await ordersCollection.findOne({ id });
      if (!order) {
        res.status(404).send("Order not found!");
        return;
      }
      res.status(200).json(order);
    } catch (error) {
      console.error("Error getting order:", error);
      res.status(500).send("Internal server error!");
    }
  })
  .put(validateRequestBody(editOrderSchema), async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
        res.status(400).send("Invalid id");
        return;
      }

      const db = getDb();
      const ordersCollection = db.collection("orders");
      console.log("Collection name in route [" + req.url + "]:", ordersCollection.collectionName);

      // const order = orders.find((order) => order.id === id);
      const order = await ordersCollection.findOne({ id });
      if (!order) {
        res.status(404).send("Order not found!");
        return;
      }

      /** @type {import("../types/entities").Order} */
      const orderUpdate = req.body;

      /** @type {import("../types/entities").Order} */
      let newOrder = {};

      newOrder.id = order.id;
      newOrder.name = orderUpdate.name ?? order.name;
      newOrder.phone_num = orderUpdate.phone_num ?? order.phone_num;
      newOrder.slots_purchased_per_lesson = orderUpdate.slots_purchased_per_lesson ?? order.slots_purchased_per_lesson;
      // newOrder.total_amount = orderUpdate.total_amount || order.total_amount;
      // orders[order.id] = newOrder;
      const updatedOrder = await ordersCollection.findOneAndUpdate({ id }, { $set: newOrder }, { returnDocument: "after" });
      res.status(200).send("Operation successful");
    } catch (error) {
      console.error("Error updating order:", error);
      res.status(500).send("Internal server error!");
    }
  })
  .delete(async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
        res.status(400).send("Invalid id");
        return;
      }

      const db = getDb();
      const ordersCollection = db.collection("orders");
      console.log("Collection name in route [" + req.url + "]:", ordersCollection.collectionName);

      // const orderId = orders.findIndex((order) => order.id === id);
      const order = await ordersCollection.findOne({ id });
      if (!order) {
        res.status(404).send("Order not found!");
        return;
      }
      // orders.splice(orderId, 1);
      const deletedOrder = await ordersCollection.findOneAndDelete({ id });
      res.status(200).send("Operation successful");
    } catch (error) {
      console.error("Error deleting order:", error);
      res.status(500).send("Internal server error!");
    }
  });

router.route("/enrolments/:lessonid").get(async (req, res) => {
  try {
    const lessonId = parseInt(req.params.lessonid);
    if (lessonId !== lessonId) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
      res.status(400).send("Invalid id");
      return;
    }

    const db = getDb();
    const ordersCollection = db.collection("orders");
    // const orders = await ordersCollection.find().toArray();
    console.log("Collection name in route [" + req.url + "]:", ordersCollection.collectionName);

    let numberOfEnrolments = 0;
    const relatedOrders = await ordersCollection.find({ "slots_purchased_per_lesson.id": lessonId }).toArray();
    relatedOrders.forEach((relatedOrder) => {
      // numberOfEnrolments += relatedOrder.slots_purchased_per_lesson.slots_purchased;
      numberOfEnrolments += relatedOrder.slots_purchased_per_lesson.reduce((previousValue, currentValue) => {
        if (currentValue.id === lessonId) return previousValue + currentValue.slots_purchased;
        else return previousValue;
      }, 0);
    });

    // orders.forEach((order) => {
    //   const relatedOrders = order.slots_purchased_per_lesson.filter((slotsPurchased) => slotsPurchased.id === lessonId);
    //   relatedOrders.forEach((relatedOrder) => {
    //     numberOfEnrolments += relatedOrder.slots_purchased;
    //   });
    // });

    res.status(200).json({ lesson_id: lessonId, enrolment_number: numberOfEnrolments });
  } catch (error) {
    console.error("Error getting enrolments for lesson with id: [" + req.params.lessonid + "]:", error);
    res.status(500).send("Internal server error!");
  }
});

module.exports = router;
