const { Router } = require("express");
const SeatRouter = Router();

const SeatController = require("../controllers/seat.conroller");

/**
 * @swagger
 * tags:
 *   - name: Seat
 *     description: Seat boshqaruvi
 */

/**
 * @swagger
 * /seat/createSeat:
 *   post:
 *     summary: Yangi joy yaratish
 *     tags: [Seat]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: object
 *     responses:
 *       201:
 *         description: Joy yaratildi
 *       409:
 *         description: Joy mavjud
 *       500:
 *         description: Server xatosi
 */
SeatRouter.post("/createSeat", SeatController.createSeat);

/**
 * @swagger
 * /seat/getAllSeats:
 *   get:
 *     tags: [Seat]
 *     summary: Barcha joylarni olish
 *     responses:
 *       200:
 *         description: Joylar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
SeatRouter.get("/getAllSeats", SeatController.getAllSeats);


/**
 * @swagger
 * /seat/getSeatById/{id}:
 *   get:
 *     tags: [Seat]
 *     summary: ID orqali joy olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Joy IDsi
 *     responses:
 *       200:
 *         description: Joy ma'lumotlari
 *       404:
 *         description: Joy topilmadi
 *       500:
 *         description: Server xatosi
 */
SeatRouter.get("/getSeatById/:id", SeatController.getSeatById);

/**
 * @swagger
 * /seat/updateSeat/{id}:
 *   put:
 *     tags: [Seat]
 *     summary: Joyni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Joy IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: object
 *     responses:
 *       200:
 *         description: Joy yangilandi
 *       404:
 *         description: Joy topilmadi
 *       500:
 *         description: Server xatosi
 */
SeatRouter.put("/updateSeat/:id", SeatController.updateSeat);

/**
 * @swagger
 * /seat/deleteSeat/{id}:
 *   delete:
 *     tags: [Seat]
 *     summary: Joyni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Joy IDsi
 *     responses:
 *       200:
 *         description: Joy o‘chirildi
 *       404:
 *         description: Joy topilmadi
 *       500:
 *         description: Server xatosi
 */
SeatRouter.delete("/deleteSeat/:id", SeatController.deleteSeat);

module.exports = SeatRouter;
