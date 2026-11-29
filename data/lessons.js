const items = [];

/** @type {import('../types/entities').Lesson} */
const item1 = {
  id: 1,
  subject: "Mathematics",
  location: "Manchester",
  image: { url: "/images/mathematics_manchester.jpg", alt: "Mathematics at Manchester" },
  price: 50,
  slots_available: 13,
};

/** @type {import('../types/entities').Lesson} */
const item2 = {
  id: 2,
  subject: "Mathematics",
  location: "London",
  image: { url: "/images/mathematics_london.jpg", alt: "Mathematics at London" },
  price: 75,
  slots_available: 15,
};

/** @type {import('../types/entities').Lesson} */
const item3 = {
  id: 3,
  subject: "Mathematics",
  location: "Dubai",
  image: { url: "/images/mathematics_dubai.jpg", alt: "Mathematics at Dubai" },
  price: 50,
  slots_available: 18,
};

/** @type {import('../types/entities').Lesson} */
const item4 = {
  id: 4,
  subject: "Mathematics",
  location: "Mauritius",
  image: { url: "/images/mathematics_mauritius.jpg", alt: "Mathematics at Mauritius" },
  price: 20,
  slots_available: 30,
};

/** @type {import('../types/entities').Lesson} */
const item5 = {
  id: 5,
  subject: "Computer Science",
  location: "Manchester",
  image: { url: "/images/computer_science_manchester.jpg", alt: "Computer Science at Manchester" },
  price: 60,
  slots_available: 21,
};

/** @type {import('../types/entities').Lesson} */
const item6 = {
  id: 6,
  subject: "Computer Science",
  location: "London",
  image: { url: "/images/computer_science_london.jpg", alt: "Computer Science at London" },
  price: 80,
  slots_available: 10,
};

/** @type {import('../types/entities').Lesson} */
const item7 = {
  id: 7,
  subject: "Computer Science",
  location: "Dubai",
  image: { url: "/images/computer_science_dubai.jpg", alt: "Computer Science at Dubai" },
  price: 65,
  slots_available: 16,
};

/** @type {import('../types/entities').Lesson} */
const item8 = {
  id: 8,
  subject: "Computer Science",
  location: "Mauritius",
  image: { url: "/images/computer_science_mauritius.jpg", alt: "Computer Science at Mauritius" },
  price: 45,
  slots_available: 55,
};

/** @type {import('../types/entities').Lesson} */
const item9 = {
  id: 9,
  subject: "English",
  location: "Manchester",
  image: { url: "/images/english_manchester.jpg", alt: "English at Manchester" },
  price: 50,
  slots_available: 13,
};

/** @type {import('../types/entities').Lesson} */
const item10 = {
  id: 10,
  subject: "English",
  location: "London",
  image: { url: "/images/english_london.jpg", alt: "English at London" },
  price: 50,
  slots_available: 13,
};

/** @type {import('../types/entities').Lesson} */
const item11 = {
  id: 11,
  subject: "English",
  location: "Dubai",
  image: { url: "/images/english_dubai.jpg", alt: "English at Dubai" },
  price: 50,
  slots_available: 13,
};

/** @type {import('../types/entities').Lesson} */
const item12 = {
  id: 12,
  subject: "Chemistry",
  location: "Manchester",
  image: { url: "/images/chemistry_manchester.jpg", alt: "Chemistry at Manchester" },
  price: 50,
  slots_available: 13,
};

/** @type {import('../types/entities').Lesson} */
const item13 = {
  id: 13,
  subject: "Chemistry",
  location: "London",
  image: { url: "/images/chemistry_london.jpg", alt: "Chemistry at London" },
  price: 50,
  slots_available: 13,
};

/** @type {import('../types/entities').Lesson} */
const item14 = {
  id: 14,
  subject: "Chemistry",
  location: "Dubai",
  image: { url: "/images/chemistry_dubai.jpg", alt: "Chemistry at Dubai" },
  price: 50,
  slots_available: 13,
};

/** @type {import('../types/entities').Lesson} */
const item15 = {
  id: 15,
  subject: "Chemistry",
  location: "Mauritius",
  image: { url: "/images/chemistry_mauritius.jpg", alt: "Chemistry at Mauritius" },
  price: 50,
  slots_available: 13,
};

items.push(item1, item2, item3, item4, item5, item6, item7, item8, item9, item10, item11, item12, item13, item14, item15);

module.exports = items;
