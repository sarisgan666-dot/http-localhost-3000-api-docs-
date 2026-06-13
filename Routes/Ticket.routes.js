const { Router } = require("express");
const TicketRouter = Router();

const TicketController = require("../controllers/Ticket.controller");

/**
 * @swagger
 * tags:
 *   - name: Ticket
 *     description: Ticket boshqaruvi
 */

/**
 * @swagger
 * /ticket/createTicket:
 *   post:
 *     summary: Yangi ticket yaratish
 *     tags: [Ticket]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: string
 *               seat_id:
 *                 type: string
 *               price:
 *                 type: integer
 *               servise_fee:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Ticket yaratildi
 *       409:
 *         description: Ticket mavjud
 *       500:
 *         description: Server xatosi
 */
TicketRouter.post(
  "/createTicket",
  TicketController.createTicket
);

/**
 * @swagger
 * /ticket/getAllTickets:
 *   get:
 *     tags: [Ticket]
 *     summary: Barcha ticketlarni olish
 *     responses:
 *       200:
 *         description: Ticketlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
TicketRouter.get(
  "/getAllTickets",
  TicketController.getTickets
);

/**
 * @swagger
 * /ticket/searchTicket:
 *   get:
 *     tags: [Ticket]
 *     summary: Ticket qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Event ID orqali qidirish
 *     responses:
 *       200:
 *         description: Topilgan ticketlar
 *       500:
 *         description: Server xatosi
 */
TicketRouter.get(
  "/searchTicket",
  TicketController.searchTicket
);

/**
 * @swagger
 * /ticket/getTicketById/{id}:
 *   get:
 *     tags: [Ticket]
 *     summary: ID orqali ticket olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket IDsi
 *     responses:
 *       200:
 *         description: Ticket ma'lumotlari
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Server xatosi
 */
TicketRouter.get(
  "/getTicketById/:id",
  TicketController.getTicketById
);

/**
 * @swagger
 * /ticket/updateTicket/{id}:
 *   put:
 *     tags: [Ticket]
 *     summary: Ticketni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               event_id:
 *                 type: string
 *               seat_id:
 *                 type: string
 *               price:
 *                 type: integer
 *               servise_fee:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Ticket yangilandi
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Server xatosi
 */
TicketRouter.put(
  "/updateTicket/:id",
  TicketController.updateTicket
);

/**
 * @swagger
 * /ticket/deleteTicket/{id}:
 *   delete:
 *     tags: [Ticket]
 *     summary: Ticketni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Ticket IDsi
 *     responses:
 *       200:
 *         description: Ticket o‘chirildi
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Server xatosi
 */
TicketRouter.delete(
  "/deleteTicket/:id",
  TicketController.deleteTicket
);

module.exports = TicketRouter;