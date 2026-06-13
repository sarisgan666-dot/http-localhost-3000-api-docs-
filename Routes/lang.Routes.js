const { Router } = require("express");
const router = Router();

const LangController = require("../controllers/lang.controller");

/**
 * @swagger
 * tags:
 *   - name: Lang
 *     description: Lang boshqaruvi
 */

/**
 * @swagger
 * /lang/createLang:
 *   post:
 *     summary: Yangi lang yaratish
 *     tags: [Lang]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Uzbek
 *     responses:
 *       201:
 *         description: Lang yaratildi
 *       409:
 *         description: Bu til allaqachon mavjud
 */
router.post("/createLang", LangController.createLang);

/**
 * @swagger
 * /lang/getLangs:
 *   get:
 *     summary: Barcha langlarni olish
 *     tags: [Lang]
 *     responses:
 *       200:
 *         description: Langlar ro‘yxati
 */
router.get("/getLangs", LangController.getLangs);

/**
 * @swagger
 * /lang/getLangById/{id}:
 *   get:
 *     summary: ID bo‘yicha lang olish
 *     tags: [Lang]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lang topildi
 *       404:
 *         description: Lang topilmadi
 */
router.get("/getLangById/:id", LangController.getLangById);

/**
 * @swagger
 * /lang/updateLang/{id}:
 *   put:
 *     summary: Lang yangilash
 *     tags: [Lang]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: English
 *     responses:
 *       200:
 *         description: Lang yangilandi
 *       404:
 *         description: Lang topilmadi
 */
router.put("/updateLang/:id", LangController.updateLang);

/**
 * @swagger
 * /lang/deleteLang/{id}:
 *   delete:
 *     summary: Lang o‘chirish
 *     tags: [Lang]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lang o‘chirildi
 *       404:
 *         description: Lang topilmadi
 */
router.delete("/deleteLang/:id", LangController.deleteLang);

module.exports = router;