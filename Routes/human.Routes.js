const { Router } = require("express");
const router = Router();

const HumanCategoryController = require("../controllers/human.controller");

/**
 * @swagger
 * tags:
 *   name: HumanCategory
 *   description: Human Category management
 */

/**
 * @swagger
 * /humanCategory/createHumanCategory:
 *   post:
 *     summary: Create new human category
 *     tags: [HumanCategory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female]
 *     responses:
 *       201:
 *         description: Human category created
 */
router.post(
  "/createHumanCategory",
  HumanCategoryController.createHuman
);

/**
 * @swagger
 * /humanCategory/getAllHumanCategories:
 *   get:
 *     summary: Get all human categories
 *     tags: [HumanCategory]
 *     responses:
 *       200:
 *         description: List of human categories
 */
router.get(
  "/getAllHumanCategories",
  HumanCategoryController.getHuman
);

/**
 * @swagger
 * /humanCategory/getHumanCategoryById/{id}:
 *   get:
 *     summary: Get human category by ID
 *     tags: [HumanCategory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Human category found
 */
router.get(
  "/getHumanCategoryById/:id",
  HumanCategoryController.getHumanById
);

/**
 * @swagger
 * /humanCategory/updateHumanCategory/{id}:
 *   put:
 *     summary: Update human category
 *     tags: [HumanCategory]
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
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female]
 *     responses:
 *       200:
 *         description: Updated successfully
 */
router.put(
  "/updateHumanCategory/:id",
  HumanCategoryController.updateHuman
);

/**
 * @swagger
 * /humanCategory/deleteHumanCategory/{id}:
 *   delete:
 *     summary: Delete human category
 *     tags: [HumanCategory]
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
  "/deleteHumanCategory/:id",
  HumanCategoryController.deleteHuman
);

module.exports = router;