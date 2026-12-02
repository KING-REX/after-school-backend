/**
 * @typedef {Object} Lesson
 * @property {number} [id]
 * @property {string} subject
 * @property {string} location
 * @property {number} price
 * @property {number} slots_available
 * @property {{ url: string, alt: string }} image
 * @property {number} teacherId
 */

/**
 * @typedef {Object} Order
 * @property {number} [id]
 * @property {string} name
 * @property {number} phone_num
 * @property {Array<{id: Lesson.id, slots_purchased: number}>} slots_purchased_per_lesson
 * @property {number} total_amount
 */

/**
 * @typedef {Object} Teacher
 * @property {number} [id]
 * @property {string} first_name
 * @property {string} last_name
 * @property {Array<number>} lesson_ids
 */

module.exports = {};
