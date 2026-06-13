const { Router } = require("express");
const TicketStatusRouter = Router();

const TicketStatusController = require("../controllers/ticketStatus.controller");

/**
 * @swagger
 * tags:
 *   - name: TicketStatus
 *     description: Ticket Status boshqaruvi
 */

/**
 * @swagger
 * /ticketstatus/createTicketStatus:
 *   post:
 *     summary: Yangi ticket status yaratish
 *     tags: [TicketStatus]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Ticket status yaratildi
 *       409:
 *         description: Status mavjud
 *       500:
 *         description: Server xatosi
 */
TicketStatusRouter.post(
  "/createTicketStatus",
  TicketStatusController.createTicketStatus
);

/**
 * @swagger
 * /ticketstatus/getAllTicketStatuses:
 *   get:
 *     tags: [TicketStatus]
 *     summary: Barcha ticket statuslarni olish
 *     responses:
 *       200:
 *         description: Statuslar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
TicketStatusRouter.get(
  "/getAllTicketStatuses",
  TicketStatusController.getTicketStatuses
);

/**
 * @swagger
 * /ticketstatus/searchTicketStatus:
 *   get:
 *     tags: [TicketStatus]
 *     summary: Ticket status qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Status nomi
 *     responses:
 *       200:
 *         description: Topilgan statuslar
 *       500:
 *         description: Server xatosi
 */
TicketStatusRouter.get(
  "/searchTicketStatus",
  TicketStatusController.searchTicketStatus
);

/**
 * @swagger
 * /ticketstatus/getTicketStatusById/{id}:
 *   get:
 *     tags: [TicketStatus]
 *     summary: ID orqali ticket status olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket Status IDsi
 *     responses:
 *       200:
 *         description: Ticket Status ma'lumotlari
 *       404:
 *         description: Status topilmadi
 *       500:
 *         description: Server xatosi
 */
TicketStatusRouter.get(
  "/getTicketStatusById/:id",
  TicketStatusController.getTicketStatusById
);

/**
 * @swagger
 * /ticketstatus/updateTicketStatus/{id}:
 *   put:
 *     tags: [TicketStatus]
 *     summary: Ticket statusni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket Status IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: Ticket Status yangilandi
 *       404:
 *         description: Status topilmadi
 *       500:
 *         description: Server xatosi
 */
TicketStatusRouter.put(
  "/updateTicketStatus/:id",
  TicketStatusController.updateTicketStatus
);

/**
 * @swagger
 * /ticketstatus/deleteTicketStatus/{id}:
 *   delete:
 *     tags: [TicketStatus]
 *     summary: Ticket statusni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket Status IDsi
 *     responses:
 *       200:
 *         description: Ticket Status o‘chirildi
 *       404:
 *         description: Status topilmadi
 *       500:
 *         description: Server xatosi
 */
TicketStatusRouter.delete(
  "/deleteTicketStatus/:id",
  TicketStatusController.deleteTicketStatus
);

module.exports = TicketStatusRouter;