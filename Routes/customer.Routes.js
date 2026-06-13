const { Router } = require("express");
const CustomerRouter = Router();

const CustomerController = require("../controllers/customer.controller");

/**
 * @swagger
 * tags:
 *   - name: Customer
 *     description: Customer boshqaruvi
 */

/**
 * @swagger
 * /customer/createCustomer:
 *   post:
 *     summary: Yangi customer yaratish
 *     tags: [Customer]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       201:
 *         description: Customer yaratildi
 *       409:
 *         description: Customer mavjud
 *       500:
 *         description: Server xatosi
 */
CustomerRouter.post(
  "/createCustomer",
  CustomerController.createCustomer
);

/**
 * @swagger
 * /customer/getAllCustomers:
 *   get:
 *     tags: [Customer]
 *     summary: Barcha customerlarni olish
 *     responses:
 *       200:
 *         description: Customerlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
CustomerRouter.get(
  "/getAllCustomers",
  CustomerController.getCustomer
);

/**
 * @swagger
 * /customer/getCustomerById/{id}:
 *   get:
 *     tags: [Customer]
 *     summary: ID orqali customer olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer IDsi
 *     responses:
 *       200:
 *         description: Customer ma'lumotlari
 *       404:
 *         description: Customer topilmadi
 *       500:
 *         description: Server xatosi
 */
CustomerRouter.get(
  "/getCustomerById/:id",
  CustomerController.getCustomerById
);

/**
 * @swagger
 * /customer/updateCustomer/{id}:
 *   put:
 *     tags: [Customer]
 *     summary: Customerni yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               address:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer yangilandi
 *       404:
 *         description: Customer topilmadi
 *       500:
 *         description: Server xatosi
 */
CustomerRouter.put(
  "/updateCustomer/:id",
  CustomerController.updateCustomer
);

/**
 * @swagger
 * /customer/deleteCustomer/{id}:
 *   delete:
 *     tags: [Customer]
 *     summary: Customerni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Customer IDsi
 *     responses:
 *       200:
 *         description: Customer o‘chirildi
 *       404:
 *         description: Customer topilmadi
 *       500:
 *         description: Server xatosi
 */
CustomerRouter.delete(
  "/deleteCustomer/:id",
  CustomerController.deleteCustomer
);

module.exports = CustomerRouter;