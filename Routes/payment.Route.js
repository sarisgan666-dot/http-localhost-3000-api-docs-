const { Router } = require("express");
const PaymentRouter = Router();
const PaymentController = require("../controllers/Payment.controller");

/**
 * @swagger
 * tags:
 *   - name: Payment
 *     description: Payment boshqaruvi
 */

/**
 * @swagger
 * /payment/createPayment:
 *   post:
 *     summary: Yangi payment yaratish
 *     tags: [Payment]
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
 *         description: Payment yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Payment mavjud
 *       500:
 *         description: Server xatosi
 */
PaymentRouter.post(
  "/createPayment",
  PaymentController.createPayment
);

/**
 * @swagger
 * /payment/getAllPayments:
 *   get:
 *     tags: [Payment]
 *     summary: Barcha paymentlarni olish
 *     responses:
 *       200:
 *         description: Paymentlar ro'yxati
 *       500:
 *         description: Server xatosi
 */
PaymentRouter.get(
  "/getAllPayments",
  PaymentController.getPayments
);

/**
 * @swagger
 * /payment/searchPayment:
 *   get:
 *     tags: [Payment]
 *     summary: Payment qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Payment nomi
 *     responses:
 *       200:
 *         description: Topilgan paymentlar
 *       500:
 *         description: Server xatosi
 */
PaymentRouter.get(
  "/searchPayment",
  PaymentController.searchPayment
);

/**
 * @swagger
 * /payment/getPaymentById/{id}:
 *   get:
 *     tags: [Payment]
 *     summary: ID orqali payment olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment IDsi
 *     responses:
 *       200:
 *         description: Payment ma'lumotlari
 *       404:
 *         description: Payment topilmadi
 *       500:
 *         description: Server xatosi
 */
PaymentRouter.get(
  "/getPaymentById/:id",
  PaymentController.getPaymentById
);

/**
 * @swagger
 * /payment/updatePayment/{id}:
 *   put:
 *     tags: [Payment]
 *     summary: Paymentni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment IDsi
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
 *         description: Payment yangilandi
 *       404:
 *         description: Payment topilmadi
 *       500:
 *         description: Server xatosi
 */
PaymentRouter.put(
  "/updatePayment/:id",
  PaymentController.updatePayment
);

/**
 * @swagger
 * /payment/deletePayment/{id}:
 *   delete:
 *     tags: [Payment]
 *     summary: Paymentni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Payment IDsi
 *     responses:
 *       200:
 *         description: Payment o‘chirildi
 *       404:
 *         description: Payment topilmadi
 *       500:
 *         description: Server xatosi
 */
PaymentRouter.delete(
  "/deletePayment/:id",
  PaymentController.deletePayment
);

module.exports = PaymentRouter;