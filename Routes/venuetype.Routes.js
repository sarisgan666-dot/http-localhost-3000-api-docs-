const { Router } = require("express");
const router = Router();

const VenueTypeController = require("../controllers/venuetype.contorller");

/**
 * @swagger
 * tags:
 *   - name: VenueType
 *     description: Venue va Type bog‘lovchi jadval
 */

/**
 * @swagger
 * /venueType/createVenueType:
 *   post:
 *     summary: Yangi venue type yaratish
 *     tags: [VenueType]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - typeId
 *             properties:
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: VenueType yaratildi
 */
router.post(
  "/createVenueType",
  VenueTypeController.createVenueType
);

/**
 * @swagger
 * /venueType/getAllVenueTypes:
 *   get:
 *     summary: Barcha venue typelarni olish
 *     tags: [VenueType]
 *     responses:
 *       200:
 *         description: VenueType listi
 */
router.get(
  "/getAllVenueTypes",
  VenueTypeController.getVenueTypes
);

/**
 * @swagger
 * /venueType/getVenueTypeById/{id}:
 *   get:
 *     summary: ID orqali venue type olish
 *     tags: [VenueType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenueType topildi
 *       404:
 *         description: VenueType topilmadi
 */
router.get(
  "/getVenueTypeById/:id",
  VenueTypeController.getVenueTypeById
);

/**
 * @swagger
 * /venueType/updateVenueType/{id}:
 *   put:
 *     summary: VenueType yangilash
 *     tags: [VenueType]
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
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: VenueType yangilandi
 */
router.put(
  "/updateVenueType/:id",
  VenueTypeController.updateVenueType
);

/**
 * @swagger
 * /venueType/deleteVenueType/{id}:
 *   delete:
 *     summary: VenueType o‘chirish
 *     tags: [VenueType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenueType o‘chirildi
 */
router.delete(
  "/deleteVenueType/:id",
  VenueTypeController.deleteVenueType
);

module.exports = router;