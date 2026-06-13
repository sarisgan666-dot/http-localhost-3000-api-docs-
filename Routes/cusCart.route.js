const { Router } = require("express");
const CusCartRouter = Router();
const CusCartController = require("../controllers/cusCart.controller");

/**
 * @swagger
 * tags:
 *   - name: CusCart
 *     description: CusCart boshqaruvi
 */

/**
 * @swagger
 * /cuscart/createCusCart:
 *   post:
 *     summary: Yangi karta yaratish
 *     tags: [CusCart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: string
 *               name:
 *                 type: string
 *               phone:
 *                 type: integer
 *               number:
 *                 type: integer
 *               year:
 *                 type: integer
 *               month:
 *                 type: integer
 *               is_active:
 *                 type: integer
 *               is_main:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Karta yaratildi
 *       409:
 *         description: Karta mavjud
 *       500:
 *         description: Server xatosi
 */
CusCartRouter.post(
  "/createCusCart",
  CusCartController.createCusCart
);

/**
 * @swagger
 * /cuscart/getAllCusCarts:
 *   get:
 *     tags: [CusCart]
 *     summary: Barcha kartalarni olish
 *     responses:
 *       200:
 *         description: Kartalar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
CusCartRouter.get(
  "/getAllCusCarts",
  CusCartController.getCusCarts
);

/**
 * @swagger
 * /cuscart/searchCusCart:
 *   get:
 *     tags: [CusCart]
 *     summary: Karta qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Karta nomi
 *     responses:
 *       200:
 *         description: Topilgan kartalar
 *       500:
 *         description: Server xatosi
 */
CusCartRouter.get(
  "/searchCusCart",
  CusCartController.searchCusCart
);

/**
 * @swagger
 * /cuscart/getCusCartById/{id}:
 *   get:
 *     tags: [CusCart]
 *     summary: ID orqali karta olish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Karta IDsi
 *     responses:
 *       200:
 *         description: Karta ma'lumotlari
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
CusCartRouter.get(
  "/getCusCartById/:id",
  CusCartController.getCusCartById
);

/**
 * @swagger
 * /cuscart/updateCusCart/{id}:
 *   put:
 *     tags: [CusCart]
 *     summary: Kartani yangilash
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Karta IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               customer_id:
 *                 type: string
 *               name:
 *                 type: string
 *               phone:
 *                 type: integer
 *               number:
 *                 type: integer
 *               year:
 *                 type: integer
 *               month:
 *                 type: integer
 *               is_active:
 *                 type: integer
 *               is_main:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Karta yangilandi
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
CusCartRouter.put(
  "/updateCusCart/:id",
  CusCartController.updateCusCart
);

/**
 * @swagger
 * /cuscart/deleteCusCart/{id}:
 *   delete:
 *     tags: [CusCart]
 *     summary: Kartani o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Karta IDsi
 *     responses:
 *       200:
 *         description: Karta o‘chirildi
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
CusCartRouter.delete(
  "/deleteCusCart/:id",
  CusCartController.deleteCusCart
);

module.exports = CusCartRouter;