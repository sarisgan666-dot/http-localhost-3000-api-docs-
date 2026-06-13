const { Router } = require("express");
const BookingcartRouter = Router();
const BookingcartController = require("../controllers/Bookingcart.controller");

/**
 * @swagger
 * tags:
 *   - name: Bookingcart
 *     description: Bookingcart boshqaruvi
 */

/**
 * @swagger
 * /bookingcart/createBookingcart:
 *   post:
 *     summary: Yangi bookingcart yaratish
 *     tags: [Bookingcart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Bookingcart yaratildi
 *       500:
 *         description: Server xatosi
 */
BookingcartRouter.post(
  "/createBookingcart",
  BookingcartController.createBookingcart
);

/**
 * @swagger
 * /bookingcart/getAllBookingcarts:
 *   get:
 *     tags: [Bookingcart]
 *     summary: Barcha bookingcartlarni olish
 *     responses:
 *       200:
 *         description: Bookingcartlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
BookingcartRouter.get(
  "/getAllBookingcarts",
  BookingcartController.getBookingcarts
);

/**
 * @swagger
 * /bookingcart/searchBookingcart:
 *   get:
 *     tags: [Bookingcart]
 *     summary: Bookingcart qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: customer_id orqali qidirish
 *     responses:
 *       200:
 *         description: Topilgan bookingcartlar
 *       500:
 *         description: Server xatosi
 */
BookingcartRouter.get(
  "/searchBookingcart",
  BookingcartController.searchBookingcart
);

/**
 * @swagger
 * /bookingcart/getBookingcartById/{id}:
 *   get:
 *     tags: [Bookingcart]
 *     summary: ID orqali bookingcart olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Bookingcart IDsi
 *     responses:
 *       200:
 *         description: Bookingcart ma'lumotlari
 *       404:
 *         description: Bookingcart topilmadi
 *       500:
 *         description: Server xatosi
 */
BookingcartRouter.get(
  "/getBookingcartById/:id",
  BookingcartController.getBookingcartById
);

/**
 * @swagger
 * /bookingcart/updateBookingcart/{id}:
 *   put:
 *     tags: [Bookingcart]
 *     summary: Bookingcartni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Bookingcart IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: string
 *               status_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Bookingcart yangilandi
 *       404:
 *         description: Bookingcart topilmadi
 *       500:
 *         description: Server xatosi
 */
BookingcartRouter.put(
  "/updateBookingcart/:id",
  BookingcartController.updateBookingcart
);

/**
 * @swagger
 * /bookingcart/deleteBookingcart/{id}:
 *   delete:
 *     tags: [Bookingcart]
 *     summary: Bookingcartni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Bookingcart IDsi
 *     responses:
 *       200:
 *         description: Bookingcart o‘chirildi
 *       404:
 *         description: Bookingcart topilmadi
 *       500:
 *         description: Server xatosi
 */
BookingcartRouter.delete(
  "/deleteBookingcart/:id",
  BookingcartController.deleteBookingcart
);

module.exports = BookingcartRouter;