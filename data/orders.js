/** @type {import("../types/entities").Order} */
const order1 = {
  id: 1,
  name: "Alex Morgan",
  phone_num: 447700900001,
  slots_purchased_per_lesson: [{ id: 1, slots_purchased: 2 }],
  total_amount: 100,
};

/** @type {import("../types/entities").Order} */
const order2 = {
  id: 2,
  name: "Sam Taylor",
  phone_num: 447700900002,
  slots_purchased_per_lesson: [
    { id: 2, slots_purchased: 2 },
    { id: 6, slots_purchased: 1 },
  ],
  total_amount: 230,
};

/** @type {import("../types/entities").Order} */
const order3 = {
  id: 3,
  name: "Jordan Lee",
  phone_num: 447700900003,
  slots_purchased_per_lesson: [
    { id: 3, slots_purchased: 3 },
    { id: 7, slots_purchased: 2 },
    { id: 11, slots_purchased: 1 },
  ],
  total_amount: 330,
};

/** @type {import("../types/entities").Order} */
const order4 = {
  id: 4,
  name: "Casey Patel",
  phone_num: 447700900004,
  slots_purchased_per_lesson: [
    { id: 4, slots_purchased: 2 },
    { id: 8, slots_purchased: 3 },
  ],
  total_amount: 175,
};

/** @type {import("../types/entities").Order} */
const order5 = {
  id: 5,
  name: "Riley Chen",
  phone_num: 447700900005,
  slots_purchased_per_lesson: [{ id: 5, slots_purchased: 2 }],
  total_amount: 120,
};

/** @type {import("../types/entities").Order} */
const order6 = {
  id: 6,
  name: "Jamie Wilson",
  phone_num: 447700900006,
  slots_purchased_per_lesson: [
    { id: 9, slots_purchased: 2 },
    { id: 10, slots_purchased: 3 },
  ],
  total_amount: 250,
};

/** @type {import("../types/entities").Order} */
const order7 = {
  id: 7,
  name: "Avery Brown",
  phone_num: 447700900007,
  slots_purchased_per_lesson: [
    { id: 12, slots_purchased: 2 },
    { id: 13, slots_purchased: 1 },
    { id: 14, slots_purchased: 3 },
  ],
  total_amount: 300,
};

/** @type {import("../types/entities").Order} */
const order8 = {
  id: 8,
  name: "Morgan Davis",
  phone_num: 447700900008,
  slots_purchased_per_lesson: [
    { id: 15, slots_purchased: 2 },
    { id: 1, slots_purchased: 3 },
  ],
  total_amount: 250,
};

/** @type {import("../types/entities").Order} */
const order9 = {
  id: 9,
  name: "Taylor Kim",
  phone_num: 447700900009,
  slots_purchased_per_lesson: [
    { id: 6, slots_purchased: 2 },
    { id: 7, slots_purchased: 1 },
  ],
  total_amount: 225,
};

/** @type {import("../types/entities").Order} */
const order10 = {
  id: 10,
  name: "Reese Ahmed",
  phone_num: 447700900010,
  slots_purchased_per_lesson: [
    { id: 2, slots_purchased: 3 },
    { id: 5, slots_purchased: 1 },
    { id: 8, slots_purchased: 2 },
  ],
  total_amount: 375,
};

module.exports = [order1, order2, order3, order4, order5, order6, order7, order8, order9, order10];
