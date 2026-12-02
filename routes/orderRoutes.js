const express = require("express");
const router = express.Router();
const { z } = require("zod");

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
const orders = require("../data/orders");
const validateRequestBody = require("../middlewares/validateRequestBody");

const resolveOrderTotalAmount = (order) => {
  let total_amount = 0;
  // total_amount += [].map(slots_purchased_per_lesson => slots_purchased_per_lesson.lesson)
};

router
  .route("/orders")
  .get((req, res) => {
    res.status(200).json(orders);
  })
  .post(validateRequestBody(createOrderSchema), (req, res) => {
    // console.log("Create order body:");
    // console.log(req.body);
    /** @type {import("../types/entities").Order} */
    const orderParam = req.body;
    /** @type {import("../types/entities").Order} */
    const newOrder = {};
    newOrder.id = orders.length; //length is the index of the next element to be added
    newOrder.name = orderParam.name;
    newOrder.phone_num = orderParam.phone_num;
    newOrder.slots_purchased_per_lesson = orderParam.slots_purchased_per_lesson;
    // newOrder.total_amount = resolveOrderTotalAmount(orderParam); // this should be derived not passed
    orders.push(newOrder);
    res.status(201).json(orders[newOrder.id]);
  });

router
  .route("/orders/:id")
  .get((req, res) => {
    const id = parseInt(req.params.id);
    if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
      res.status(400).send("Invalid id");
    }
    const order = orders.find((order) => order.id === id);
    if (!order) res.status(404).send("Order not found!");
    res.status(200).json(order);
  })
  .put(validateRequestBody(editOrderSchema), (req, res) => {
    const id = parseInt(req.params.id);
    if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
      res.status(400).send("Invalid id");
    }
    const order = orders.find((order) => order.id === id);
    if (!order) res.status(404).send("Order not found!");
    /** @type {import("../types/entities").Order} */
    const orderUpdate = req.body;
    /** @type {import("../types/entities").Order} */
    let newOrder = {};
    newOrder.id = order.id;
    newOrder.name = orderUpdate.name ?? order.name;
    newOrder.phone_num = orderUpdate.phone_num ?? order.phone_num;
    newOrder.slots_purchased_per_lesson = orderUpdate.slots_purchased_per_lesson ?? order.slots_purchased_per_lesson;
    // newOrder.total_amount = orderUpdate.total_amount || order.total_amount;
    orders[order.id] = newOrder;
    res.status(200).send("Operation successful");
  })
  .delete((req, res) => {
    const id = parseInt(req.params.id);
    if (id !== id) /* NaN is never equal to itself - so basically if(Number.isNaN(id)) */ {
      res.status(400).send("Invalid id");
    }
    const orderId = orders.findIndex((order) => order.id === id);
    if (orderId === -1) res.status(404).send("Order not found!");
    orders.splice(orderId, 1);
    res.status(200).send("Operation successful");
  });

router.route("/enrolments/:lessonid").get((req, res) => {
  const lessonId = req.params.lessonid;
  let numberOfEnrolments = 0;
  orders.forEach((order) => {
    const relatedOrders = order.slots_purchased_per_lesson.filter((slotsPurchased) => slotsPurchased.id === lessonId);
    relatedOrders.forEach((relatedOrder) => {
      numberOfEnrolments += relatedOrder.slots_purchased;
    });
  });
  res.status(200).send({ lesson_id: lessonId, enrolment_number: numberOfEnrolments });
});

module.exports = router;
