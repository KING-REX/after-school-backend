const items = [];

/** @type {import('../types/entities').Lesson} */
const item1 = {
  id: 1,
  subject: "Mathematics",
  location: "Manchester",
  image: { url: "/images/mathematics_manchester.jpg", alt: "Mathematics at Manchester" },
  price: 50,
  slots_available: 17,
  teacherId: 1,
};

/** @type {import('../types/entities').Lesson} */
const item2 = {
  id: 2,
  subject: "Mathematics",
  location: "London",
  image: { url: "/images/mathematics_london.jpg", alt: "Mathematics at London" },
  price: 75,
  slots_available: 14,
  teacherId: 2,
};

/** @type {import('../types/entities').Lesson} */
const item3 = {
  id: 3,
  subject: "Mathematics",
  location: "Dubai",
  image: { url: "/images/mathematics_dubai.jpg", alt: "Mathematics at Dubai" },
  price: 50,
  slots_available: 20,
  teacherId: 2,
};

/** @type {import('../types/entities').Lesson} */
const item4 = {
  id: 4,
  subject: "Mathematics",
  location: "Mauritius",
  image: { url: "/images/mathematics_mauritius.jpg", alt: "Mathematics at Mauritius" },
  price: 20,
  slots_available: 24,
  teacherId: 2,
};

/** @type {import('../types/entities').Lesson} */
const item5 = {
  id: 5,
  subject: "Computer Science",
  location: "Manchester",
  image: { url: "/images/computer_science_manchester.jpg", alt: "Computer Science at Manchester" },
  price: 60,
  slots_available: 16,
  teacherId: 2,
};

/** @type {import('../types/entities').Lesson} */
const item6 = {
  id: 6,
  subject: "Computer Science",
  location: "London",
  image: { url: "/images/computer_science_london.jpg", alt: "Computer Science at London" },
  price: 80,
  slots_available: 12,
  teacherId: 3,
};

/** @type {import('../types/entities').Lesson} */
const item7 = {
  id: 7,
  subject: "Computer Science",
  location: "Dubai",
  image: { url: "/images/computer_science_dubai.jpg", alt: "Computer Science at Dubai" },
  price: 65,
  slots_available: 19,
  teacherId: 3,
};

/** @type {import('../types/entities').Lesson} */
const item8 = {
  id: 8,
  subject: "Computer Science",
  location: "Mauritius",
  image: { url: "/images/computer_science_mauritius.jpg", alt: "Computer Science at Mauritius" },
  price: 45,
  slots_available: 25,
  teacherId: 4,
};

/** @type {import('../types/entities').Lesson} */
const item9 = {
  id: 9,
  subject: "English",
  location: "Manchester",
  image: { url: "/images/english_manchester.jpg", alt: "English at Manchester" },
  price: 50,
  slots_available: 11,
  teacherId: 7,
};

/** @type {import('../types/entities').Lesson} */
const item10 = {
  id: 10,
  subject: "English",
  location: "London",
  image: { url: "/images/english_london.jpg", alt: "English at London" },
  price: 50,
  slots_available: 22,
  teacherId: 5,
};

/** @type {import('../types/entities').Lesson} */
const item11 = {
  id: 11,
  subject: "English",
  location: "Dubai",
  image: { url: "/images/english_dubai.jpg", alt: "English at Dubai" },
  price: 50,
  slots_available: 18,
  teacherId: 5,
};

/** @type {import('../types/entities').Lesson} */
const item12 = {
  id: 12,
  subject: "Chemistry",
  location: "Manchester",
  image: { url: "/images/chemistry_manchester.jpg", alt: "Chemistry at Manchester" },
  price: 50,
  slots_available: 15,
  teacherId: 6,
};

/** @type {import('../types/entities').Lesson} */
const item13 = {
  id: 13,
  subject: "Chemistry",
  location: "London",
  image: { url: "/images/chemistry_london.jpg", alt: "Chemistry at London" },
  price: 50,
  slots_available: 23,
  teacherId: 7,
};

/** @type {import('../types/entities').Lesson} */
const item14 = {
  id: 14,
  subject: "Chemistry",
  location: "Dubai",
  image: { url: "/images/chemistry_dubai.jpg", alt: "Chemistry at Dubai" },
  price: 50,
  slots_available: 10,
  teacherId: 9,
};

/** @type {import('../types/entities').Lesson} */
const item15 = {
  id: 15,
  subject: "Chemistry",
  location: "Mauritius",
  image: { url: "/images/chemistry_mauritius.jpg", alt: "Chemistry at Mauritius" },
  price: 50,
  slots_available: 21,
  teacherId: 8,
};

/** @type {import('../types/entities').Lesson} */
const item16 = {
  id: 16,
  subject: "English",
  location: "Mauritius",
  image: { url: "/images/english_mauritius.jpg", alt: "English at Mauritius" },
  price: 50,
  slots_available: 14,
  teacherId: 5,
};

/** @type {import('../types/entities').Lesson} */
const item17 = {
  id: 17,
  subject: "Biology",
  location: "Manchester",
  image: { url: "/images/biology_manchester.jpg", alt: "Biology at Manchester" },
  price: 55,
  slots_available: 19,
  teacherId: 10,
};

/** @type {import('../types/entities').Lesson} */
const item18 = {
  id: 18,
  subject: "Biology",
  location: "London",
  image: { url: "/images/biology_london.jpg", alt: "Biology at London" },
  price: 65,
  slots_available: 16,
  teacherId: 9,
};

/** @type {import('../types/entities').Lesson} */
const item19 = {
  id: 19,
  subject: "Biology",
  location: "Dubai",
  image: { url: "/images/biology_dubai.jpg", alt: "Biology at Dubai" },
  price: 60,
  slots_available: 22,
  teacherId: 10,
};

/** @type {import('../types/entities').Lesson} */
const item20 = {
  id: 20,
  subject: "Biology",
  location: "Mauritius",
  image: { url: "/images/biology_mauritius.jpg", alt: "Biology at Mauritius" },
  price: 45,
  slots_available: 13,
  teacherId: 9,
};

items.push(
  item1,
  item2,
  item3,
  item4,
  item5,
  item6,
  item7,
  item8,
  item9,
  item10,
  item11,
  item12,
  item13,
  item14,
  item15,
  item16,
  item17,
  item18,
  item19,
  item20,
);

module.exports = items;
