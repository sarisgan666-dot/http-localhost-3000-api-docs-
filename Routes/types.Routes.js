const { Router } = require("express");
const TypesRouter = Router();
const TypesController = require("../controllers/types.controller");

/**
 * @swagger
 * tags:
 *   name: Types
 *   description: Types management
 */

/**
 * @swagger
 * /types/createTypes:
 *   post:
 *     summary: Create new type
 *     tags: [Types]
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
 *         description: Type created successfully
 */
TypesRouter.post(
  "/createTypes",
  TypesController.createTypes
);

/**
 * @swagger
 * /types/getAllTypes:
 *   get:
 *     summary: Get all types
 *     tags: [Types]
 *     responses:
 *       200:
 *         description: List of all types
 */
TypesRouter.get(
  "/getAllTypes",
  TypesController.getTypes
);

/**
 * @swagger
 * /types/getTypeById/{id}:
 *   get:
 *     summary: Get type by ID
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Type found
 *       404:
 *         description: Type not found
 */
TypesRouter.get(
  "/getTypeById/:id",
  TypesController.getTypesById
);

/**
 * @swagger
 * /types/updateTypes/{id}:
 *   put:
 *     summary: Update type
 *     tags: [Types]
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
 *         description: Type updated successfully
 */
TypesRouter.put(
  "/updateTypes/:id",
  TypesController.updateTypes
);

/**
 * @swagger
 * /types/deleteTypes/{id}:
 *   delete:
 *     summary: Delete type
 *     tags: [Types]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Type deleted successfully
 */
TypesRouter.delete(
  "/deleteTypes/:id",
  TypesController.deleteTypes
);

module.exports = TypesRouter;