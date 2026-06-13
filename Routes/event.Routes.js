const { Router } = require("express");
const EventRouter = Router();

const EventController = require("../controllers/even.contoller");

/**
 * @swagger
 * tags:
 *   - name: Event
 *     description: Event boshqaruvi
 */

/**
 * @swagger
 * /event/createEvent:
 *   post:
 *     summary: Yangi event yaratish
 *     tags: [Event]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: integer
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *                 format: date
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               release_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Event yaratildi
 *       409:
 *         description: Event mavjud
 *       500:
 *         description: Server xatosi
 */
EventRouter.post("/createEvent", EventController.createEvent);

/**
 * @swagger
 * /event/getAllEvents:
 *   get:
 *     tags: [Event]
 *     summary: Barcha eventlarni olish
 *     responses:
 *       200:
 *         description: Eventlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
EventRouter.get("/getAllEvents", EventController.getAllEvents);

/**
 * @swagger
 * /event/getEventById/{id}:
 *   get:
 *     tags: [Event]
 *     summary: ID orqali event olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event IDsi
 *     responses:
 *       200:
 *         description: Event ma'lumotlari
 *       404:
 *         description: Event topilmadi
 *       500:
 *         description: Server xatosi
 */
EventRouter.get("/getEventById/:id", EventController.getEventById);

/**
 * @swagger
 * /event/updateEvent/{id}:
 *   put:
 *     tags: [Event]
 *     summary: Eventni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: integer
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               start_time:
 *                 type: string
 *               finish_date:
 *                 type: string
 *                 format: date
 *               finish_time:
 *                 type: string
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               release_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Event yangilandi
 *       404:
 *         description: Event topilmadi
 *       500:
 *         description: Server xatosi
 */
EventRouter.put("/updateEvent/:id", EventController.updateEvent);

/**
 * @swagger
 * /event/deleteEvent/{id}:
 *   delete:
 *     tags: [Event]
 *     summary: Eventni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Event IDsi
 *     responses:
 *       200:
 *         description: Event o‘chirildi
 *       404:
 *         description: Event topilmadi
 *       500:
 *         description: Server xatosi
 */
EventRouter.delete("/deleteEvent/:id", EventController.deleteEvent);

module.exports = EventRouter;