const { Router } = require("express");
const router = Router();

const EventTypeController = require("../controllers/eventType.controller");

/**
 * @swagger
 * tags:
 *   name: EventType
 *   description: Event Type management
 */

/**
 * @swagger
 * /eventType/createEventType:
 *   post:
 *     summary: Create new event type
 *     tags: [EventType]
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
 *         description: Event type created successfully
 */
router.post(
  "/createEventType",
  EventTypeController.createEventType
);

/**
 * @swagger
 * /eventType/getAllEventTypes:
 *   get:
 *     summary: Get all event types
 *     tags: [EventType]
 *     responses:
 *       200:
 *         description: List of all event types
 */
router.get(
  "/getAllEventTypes",
  EventTypeController.getAllEventTypes
);

/**
 * @swagger
 * /eventType/getEventTypeById/{id}:
 *   get:
 *     summary: Get event type by ID
 *     tags: [EventType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event type found
 *       404:
 *         description: Event type not found
 */
router.get(
  "/getEventTypeById/:id",
  EventTypeController.getEventTypeById
);

/**
 * @swagger
 * /eventType/updateEventType/{id}:
 *   put:
 *     summary: Update event type
 *     tags: [EventType]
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
 *         description: Event type updated
 */
router.put(
  "/updateEventType/:id",
  EventTypeController.updateEventType
);

/**
 * @swagger
 * /eventType/deleteEventType/{id}:
 *   delete:
 *     summary: Delete event type
 *     tags: [EventType]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event type deleted
 */
router.delete(
  "/deleteEventType/:id",
  EventTypeController.deleteEventType
);

module.exports = router;