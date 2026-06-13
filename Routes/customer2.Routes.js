const { Router } = require("express");
const Customer2Router = Router();

const Customer2Controller = require("../controllers/customer2.controller");

/**
 * @swagger
 * tags:
 *   name: Customer2
 *   description: Customer Address API
 */

/**
 * @swagger
 * /customer2/createCustomer2:
 *   post:
 *     summary: Yangi customer address yaratish
 *     tags: [Customer2]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: integer
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       201:
 *         description: Customer address yaratildi
 *       409:
 *         description: Address mavjud
 *       500:
 *         description: Server xatosi
 */
Customer2Router.post(
  "/createCustomer2",
  Customer2Controller.createCustomer2
);

/**
 * @swagger
 * /customer2/getAllCustomer2:
 *   get:
 *     tags: [Customer2]
 *     summary: Barcha customer addresslarni olish
 *     responses:
 *       200:
 *         description: Addresslar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
Customer2Router.get(
  "/getAllCustomer2",
  Customer2Controller.getAllCustomer2
);

/**
 * @swagger
 * /customer2/getCustomer2ById/{id}:
 *   get:
 *     tags: [Customer2]
 *     summary: ID orqali customer address olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Address IDsi
 *     responses:
 *       200:
 *         description: Address ma'lumotlari
 *       404:
 *         description: Address topilmadi
 *       500:
 *         description: Server xatosi
 */
Customer2Router.get(
  "/getCustomer2ById/:id",
  Customer2Controller.getCustomer2ById
);

/**
 * @swagger
 * /customer2/updateCustomer2/{id}:
 *   put:
 *     tags: [Customer2]
 *     summary: Customer addressni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Address IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               region_id:
 *                 type: integer
 *               district_id:
 *                 type: integer
 *               street:
 *                 type: string
 *               house:
 *                 type: string
 *               flat:
 *                 type: integer
 *               location:
 *                 type: string
 *               post_index:
 *                 type: string
 *               info:
 *                 type: string
 *     responses:
 *       200:
 *         description: Address yangilandi
 *       404:
 *         description: Address topilmadi
 *       500:
 *         description: Server xatosi
 */
Customer2Router.put(
  "/updateCustomer2/:id",
  Customer2Controller.updateCustomer2
);

/**
 * @swagger
 * /customer2/deleteCustomer2/{id}:
 *   delete:
 *     tags: [Customer2]
 *     summary: Customer addressni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Address IDsi
 *     responses:
 *       200:
 *         description: Address o‘chirildi
 *       404:
 *         description: Address topilmadi
 *       500:
 *         description: Server xatosi
 */
Customer2Router.delete(
  "/deleteCustomer2/:id",
  Customer2Controller.deleteCustomer2
);

module.exports = Customer2Router;