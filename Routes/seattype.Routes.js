const { Router } = require("express");
const router = Router();

const SeatTypeController = require("../controllers/seatType.controller");

/**
 * @swagger
 * tags:
 *   name: SeatType
 *   description: Seat Type management
 */

/**
 * @swagger
 * /seatType/createSeatType:
 *   post:
 *     summary: Create new seat type
 *     tags: [SeatType]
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
 *         description: Seat type created
 */
router.post(
  "/createSeatType",
  SeatTypeController.createSeattype
);

/**
 * @swagger
 * /seatType/getAllSeatTypes:
 *   get:
 *     summary: Get all seat types
 *     tags: [SeatType]
 *     responses:
 *       200:
 *         description: List of seat types
 */
router.get(
  "/getAllSeatTypes",
  SeatTypeController.getAllSeatTypes
);

/**
 * @swagger
 * /seatType/getSeatTypeById/{id}:
 *   get:
 *     summary: Get seat type by id
 *     tags: [SeatType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Seat type found
 */
router.get(
  "/getSeatTypeById/:id",
  SeatTypeController.getSeattypeById
);

/**
 * @swagger
 * /seatType/updateSeatType/{id}:
 *   put:
 *     summary: Update seat type
 *     tags: [SeatType]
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
 *         description: Updated successfully
 */
router.put(
  "/updateSeatType/:id",
  SeatTypeController.updateSeattype
);

/**
 * @swagger
 * /seatType/deleteSeatType/{id}:
 *   delete:
 *     summary: Delete seat type
 *     tags: [SeatType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Deleted successfully
 */
router.delete(
  "/deleteSeatType/:id",
  SeatTypeController.deleteSeattype
);

module.exports = router;