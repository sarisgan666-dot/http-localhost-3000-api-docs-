const { Router } = require("express");
const router = Router();

const VenueController = require("../controllers/venue.controller");

/**
 * @swagger
 * tags:
 *   name: Venue
 *   description: Venue management
 */

/**
 * @swagger
 * /venue/createVenue:
 *   post:
 *     summary: Create new venue
 *     tags: [Venue]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Venue created successfully
 */
router.post(
  "/createVenue",
  VenueController.createVenue
);

/**
 * @swagger
 * /venue/getAllVenues:
 *   get:
 *     summary: Get all venues
 *     tags: [Venue]
 *     responses:
 *       200:
 *         description: List of venues
 */
router.get(
  "/getAllVenues",
  VenueController.getVenues
);

/**
 * @swagger
 * /venue/getVenueById/{id}:
 *   get:
 *     summary: Get venue by ID
 *     tags: [Venue]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue found
 *       404:
 *         description: Venue not found
 */
router.get(
  "/getVenueById/:id",
  VenueController.getVenueById
);

/**
 * @swagger
 * /venue/updateVenue/{id}:
 *   put:
 *     summary: Update venue
 *     tags: [Venue]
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
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Venue updated successfully
 */
router.put(
  "/updateVenue/:id",
  VenueController.updateVenue
);

/**
 * @swagger
 * /venue/deleteVenue/{id}:
 *   delete:
 *     summary: Delete venue
 *     tags: [Venue]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue deleted successfully
 */
router.delete(
  "/deleteVenue/:id",
  VenueController.deleteVenue
);

module.exports = router;