const { Router } = require("express");
const router = Router();

const VenuePhotoController = require("../controllers/venuePhoto.controller");

/**
 * @swagger
 * tags:
 *   - name: VenuePhoto
 *     description: Venue rasmlari boshqaruvi
 */

/**
 * @swagger
 * /venuePhoto/createVenuePhoto:
 *   post:
 *     summary: Yangi venue photo yaratish
 *     tags: [VenuePhoto]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - url
 *             properties:
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       201:
 *         description: Venue photo yaratildi
 */
router.post(
  "/createVenuePhoto",
  VenuePhotoController.createVenuePhoto
);

/**
 * @swagger
 * /venuePhoto/getAllVenuePhotos:
 *   get:
 *     summary: Barcha venue photolarni olish
 *     tags: [VenuePhoto]
 *     responses:
 *       200:
 *         description: Venue photo listi
 */
router.get(
  "/getAllVenuePhotos",
  VenuePhotoController.getVenuePhotos
);

/**
 * @swagger
 * /venuePhoto/getVenuePhotoById/{id}:
 *   get:
 *     summary: ID orqali venue photo olish
 *     tags: [VenuePhoto]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue photo topildi
 *       404:
 *         description: Venue photo topilmadi
 */
router.get(
  "/getVenuePhotoById/:id",
  VenuePhotoController.getVenuePhotoById
);

/**
 * @swagger
 * /venuePhoto/updateVenuePhoto/{id}:
 *   put:
 *     summary: Venue photo yangilash
 *     tags: [VenuePhoto]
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
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: Venue photo yangilandi
 */
router.put(
  "/updateVenuePhoto/:id",
  VenuePhotoController.updateVenuePhoto
);

/**
 * @swagger
 * /venuePhoto/deleteVenuePhoto/{id}:
 *   delete:
 *     summary: Venue photo o‘chirish
 *     tags: [VenuePhoto]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue photo o‘chirildi
 */
router.delete(
  "/deleteVenuePhoto/:id",
  VenuePhotoController.deleteVenuePhoto
);

module.exports = router;