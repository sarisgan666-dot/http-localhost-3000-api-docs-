const { Router } = require("express");
const IcartRouter = Router();
const IcartController = require("../controllers/Icart.controller");

/**
 * @swagger
 * tags:
 *   - name: Icart
 *     description: Savatdagi chiptalar (Icart) boshqaruvi
 */

/**
 * @swagger
 * /icart/createIcart:
 *   post:
 *     summary: Yangi icart yaratish (Savatga chipta qo'shish)
 *     tags: [Icart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: string
 *               cart_id:
 *                 type: string
 *     responses:
 *       201:
 *         description: Icart yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Icart mavjud
 *       500:
 *         description: Server xatosi
 */
IcartRouter.post(
  "/createIcart",
  IcartController.createIcart
);

/**
 * @swagger
 * /icart/getAllIcarts:
 *   get:
 *     tags: [Icart]
 *     summary: Barcha icartlarni olish
 *     responses:
 *       200:
 *         description: Icartlar ro'yxati
 *       500:
 *         description: Server xatosi
 */
IcartRouter.get(
  "/getAllIcarts",
  IcartController.getIcarts
);

/**
 * @swagger
 * /icart/searchIcart:
 *   get:
 *     tags: [Icart]
 *     summary: Icartni ticket_id orqali qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Chipta IDsi (ticket_id)
 *     responses:
 *       200:
 *         description: Topilgan icartlar
 *       500:
 *         description: Server xatosi
 */
IcartRouter.get(
  "/searchIcart",
  IcartController.searchIcart
);

/**
 * @swagger
 * /icart/getIcartById/{id}:
 *   get:
 *     tags: [Icart]
 *     summary: ID orqali icart olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Icart IDsi
 *     responses:
 *       200:
 *         description: Icart ma'lumotlari
 *       404:
 *         description: Icart topilmadi
 *       500:
 *         description: Server xatosi
 */
IcartRouter.get(
  "/getIcartById/:id",
  IcartController.getIcartById
);

/**
 * @swagger
 * /icart/updateIcart/{id}:
 *   put:
 *     tags: [Icart]
 *     summary: Icartni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Icart IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: string
 *               cart_id:
 *                 type: string
 *     responses:
 *       200:
 *         description: Icart yangilandi
 *       404:
 *         description: Icart topilmadi
 *       500:
 *         description: Server xatosi
 */
IcartRouter.put(
  "/updateIcart/:id",
  IcartController.updateIcart
);

/**
 * @swagger
 * /icart/deleteIcart/{id}:
 *   delete:
 *     tags: [Icart]
 *     summary: Icartni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Icart IDsi
 *     responses:
 *       200:
 *         description: Icart o‘chirildi
 *       404:
 *         description: Icart topilmadi
 *       500:
 *         description: Server xatosi
 */
IcartRouter.delete("/deleteIcart/:id",IcartController.deleteIcart
);

module.exports = IcartRouter;