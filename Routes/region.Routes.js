const { Router } = require("express");
const router = Router();
const RegionController = require("../controllers/region.controller");

/**
 * @swagger
 * tags:
 *   name: Region
 *   description: Region boshqaruvi
 */

/**
 * @swagger
 * /region/createRegion:
 *   post:
 *     summary: Yangi region yaratish
 *     tags: [Region]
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
 *         description: Region yaratildi
 *       409:
 *         description: Region mavjud
 *       500:
 *         description: Server xatosi
 */
router.post("/createRegion", RegionController.createRegion);

/**
 * @swagger
 * /region/getAllRegions:
 *   get:
 *     summary: Barcha regionlarni olish
 *     tags: [Region]
 *     responses:
 *       200:
 *         description: Regionlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
router.get("/getAllRegions", RegionController.getRegions);

/**
 * @swagger
 * /region/getRegionById/{id}:
 *   get:
 *     summary: Regionni ID bo‘yicha olish
 *     tags: [Region]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Region topildi
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server xatosi
 */
router.get("/getRegionById/:id", RegionController.getRegionById);

/**
 * @swagger
 * /region/updateRegion/{id}:
 *   put:
 *     summary: Regionni yangilash
 *     tags: [Region]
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
 *     responses:
 *       200:
 *         description: Region yangilandi
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server xatosi
 */
router.put("/updateRegion/:id", RegionController.updateRegion);

/**
 * @swagger
 * /region/deleteRegion/{id}:
 *   delete:
 *     summary: Regionni o‘chirish
 *     tags: [Region]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Region o‘chirildi
 *       404:
 *         description: Region topilmadi
 *       500:
 *         description: Server xatosi
 */
router.delete("/deleteRegion/:id", RegionController.deleteRegion);

module.exports = router;
