const { Router } = require("express");
const CartRouter = Router();
const CartController = require("../controllers/Cart.controller");

/**
 * @swagger
 * tags:
 *   - name: Cart
 *     description: Savat (Cart) boshqaruvi
 */

/**
 * @swagger
 * /cart/createCart:
 *   post:
 *     summary: Yangi savat yaratish
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cart_id:
 *                 type: string
 *               payment_id:
 *                 type: string
 *               delivery_id:
 *                 type: string
 *               discount_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Savat yaratildi
 *       409:
 *         description: Savat allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
CartRouter.post("/createCart", CartController.createCart);

/**
 * @swagger
 * /cart/getAllCarts:
 *   get:
 *     tags: [Cart]
 *     summary: Barcha savatlarni olish
 *     responses:
 *       200:
 *         description: Savatlar ro'yxati
 *       500:
 *         description: Server xatosi
 */
CartRouter.get("/getAllCarts", CartController.getCarts);

/**
 * @swagger
 * /cart/searchCart:
 *   get:
 *     tags: [Cart]
 *     summary: Savatni cart_id orqali qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Savat (cart_id) kodi
 *     responses:
 *       200:
 *         description: Topilgan savatlar
 *       500:
 *         description: Server xatosi
 */
CartRouter.get("/searchCart", CartController.searchCart);

/**
 * @swagger
 * /cart/getCartById/{id}:
 *   get:
 *     tags: [Cart]
 *     summary: ID orqali savatni olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Savatning tartib raqami (Primary Key ID)
 *     responses:
 *       200:
 *         description: Savat ma'lumotlari
 *       404:
 *         description: Savat topilmadi
 *       500:
 *         description: Server xatosi
 */
CartRouter.get("/getCartById/:id", CartController.getCartById);

/**
 * @swagger
 * /cart/updateCart/{id}:
 *   put:
 *     tags: [Cart]
 *     summary: Savat ma'lumotlarini yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Savat IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cart_id:
 *                 type: string
 *               payment_id:
 *                 type: string
 *               delivery_id:
 *                 type: string
 *               discount_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Savat yangilandi
 *       404:
 *         description: Savat topilmadi
 *       500:
 *         description: Server xatosi
 */
CartRouter.put("/updateCart/:id", CartController.updateCart);

/**
 * @swagger
 * /cart/deleteCart/{id}:
 *   delete:
 *     tags: [Cart]
 *     summary: Savatni o'chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Savat IDsi
 *     responses:
 *       200:
 *         description: Savat o'chirildi
 *       404:
 *         description: Savat topilmadi
 *       500:
 *         description: Server xatosi
 */
CartRouter.delete("/deleteCart/:id", CartController.deleteCart);

module.exports = CartRouter;