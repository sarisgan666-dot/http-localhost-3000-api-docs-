const { Router } = require("express");
const router = Router();
const DistrictController = require("../controllers/district.controller");

/**
 * @swagger
 * tags:
 *   name: District
 *   description: District boshqaruvi
 */

/**
 * @swagger
 * /district/createDistrict:
 *   post:
 *     summary: Yangi district yaratish
 *     tags: [District]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: District yaratildi
 *       409:
 *         description: District mavjud
 *       500:
 *         description: Server xatosi
 */
router.post("/createDistrict", DistrictController.createDistrict);

/**
 * @swagger
 * /district/getAllDistricts:
 *   get:
 *     summary: Barcha districtlarni olish
 *     tags: [District]
 *     responses:
 *       200:
 *         description: Districtlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/getAllDistricts", DistrictController.getDistricts);

/**
 * @swagger
 * /district/getDistrictById/{id}:
 *   get:
 *     summary: Districtni ID bo‘yicha olish
 *     tags: [District]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: District topildi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/getDistrictById/:id", DistrictController.getDistrictById);

/**
 * @swagger
 * /district/updateDistrict/{id}:
 *   put:
 *     summary: Districtni yangilash
 *     tags: [District]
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
 *               regionId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: District yangilandi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/updateDistrict/:id", DistrictController.updateDistrict);

/**
 * @swagger
 * /district/deleteDistrict/{id}:
 *   delete:
 *     summary: Districtni o‘chirish
 *     tags: [District]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: District o‘chirildi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/deleteDistrict/:id", DistrictController.deleteDistrict);

module.exports = router;
