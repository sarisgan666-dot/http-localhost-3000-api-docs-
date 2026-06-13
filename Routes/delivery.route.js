const { Router } = require("express");
const DeliveryRouter = Router();
const DeliveryController = require("../controllers/Delivery.controller");

/**
 * @swagger
 * tags:
 *   - name: Delivery
 *     description: Delivery boshqaruvi
 */

/**
 * @swagger
 * /delivery/createDelivery:
 *   post:
 *     summary: Yangi delivery yaratish
 *     tags: [Delivery]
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
 *         description: Delivery yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Delivery mavjud
 *       500:
 *         description: Server xatosi
 */
DeliveryRouter.post(
  "/createDelivery",
  DeliveryController.createDelivery
);

/**
 * @swagger
 * /delivery/getAllDeliveries:
 *   get:
 *     tags: [Delivery]
 *     summary: Barcha deliverylarni olish
 *     responses:
 *       200:
 *         description: Deliverylar ro'yxati
 *       500:
 *         description: Server xatosi
 */
DeliveryRouter.get(
  "/getAllDeliveries",
  DeliveryController.getDeliveries
);

/**
 * @swagger
 * /delivery/searchDelivery:
 *   get:
 *     tags: [Delivery]
 *     summary: Delivery qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Delivery nomi
 *     responses:
 *       200:
 *         description: Topilgan deliverylar
 *       500:
 *         description: Server xatosi
 */
DeliveryRouter.get(
  "/searchDelivery",
  DeliveryController.searchDelivery
);

/**
 * @swagger
 * /delivery/getDeliveryById/{id}:
 *   get:
 *     tags: [Delivery]
 *     summary: ID orqali delivery olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery IDsi
 *     responses:
 *       200:
 *         description: Delivery ma'lumotlari
 *       404:
 *         description: Delivery topilmadi
 *       500:
 *         description: Server xatosi
 */
DeliveryRouter.get(
  "/getDeliveryById/:id",
  DeliveryController.getDeliveryById
);

/**
 * @swagger
 * /delivery/updateDelivery/{id}:
 *   put:
 *     tags: [Delivery]
 *     summary: Deliveryni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery IDsi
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
 *         description: Delivery yangilandi
 *       404:
 *         description: Delivery topilmadi
 *       500:
 *         description: Server xatosi
 */
DeliveryRouter.put(
  "/updateDelivery/:id",
  DeliveryController.updateDelivery
);

/**
 * @swagger
 * /delivery/deleteDelivery/{id}:
 *   delete:
 *     tags: [Delivery]
 *     summary: Deliveryni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Delivery IDsi
 *     responses:
 *       200:
 *         description: Delivery o‘chirildi
 *       404:
 *         description: Delivery topilmadi
 *       500:
 *         description: Server xatosi
 */
DeliveryRouter.delete("/deleteDelivery/:id",DeliveryController.deleteDelivery
);

module.exports = DeliveryRouter;