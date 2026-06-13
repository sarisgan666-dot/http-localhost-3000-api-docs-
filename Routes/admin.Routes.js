const { Router } = require("express");
const router = Router();

const AdminController = require("../controllers/admin.controller");

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin management
 */

/**
 * @swagger
 * /admin/createAdmin:
 *   post:
 *     summary: Create new admin
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Admin created successfully
 */
router.post("/createAdmin", AdminController.createAdmin);

/**
 * @swagger
 * /admin/getAllAdmins:
 *   get:
 *     summary: Get all admins
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: List of all admins
 */
router.get("/getAllAdmins", AdminController.getAdmins);

/**
 * @swagger
 * /admin/getAdminById/{id}:
 *   get:
 *     summary: Get admin by ID
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Admin found
 *       404:
 *         description: Admin not found
 */
router.get("/getAdminById/:id", AdminController.getAdminById);

/**
 * @swagger
 * /admin/updateAdmin/{id}:
 *   put:
 *     summary: Update admin
 *     tags: [Admin]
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
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Admin updated successfully
 */
router.put("/updateAdmin/:id", AdminController.updateAdmin);

/**
 * @swagger
 * /admin/deleteAdmin/{id}:
 *   delete:
 *     summary: Delete admin
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Admin deleted successfully
 */
router.delete("/deleteAdmin/:id", AdminController.deleteAdmin);

/**
 * @swagger
 * /admin/searchAdmin:
 *   get:
 *     summary: Search admin by name
 *     tags: [Admin]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 */
router.get("/searchAdmin", AdminController.searchAdmin);

module.exports = router;
