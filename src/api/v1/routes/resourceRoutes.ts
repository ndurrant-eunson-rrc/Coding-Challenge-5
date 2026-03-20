import express, { Router } from "express";
import * as resourceController from "../controllers/resourceController";

const router: Router = express.Router();

/**
 * @openapi
 * /health:
 *   get:
 *     summary: Health check
 *     description: Returns the current health status of the API including uptime and version information.
 *     tags:
 *       - Health
 *     responses:
 *       '200':
 *         description: API is healthy and running
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: OK
 *                 uptime:
 *                   type: number
 *                   description: Server uptime in seconds
 *                   example: 123.45
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *                   example: "2024-01-15T10:30:00.000Z"
 *                 version:
 *                   type: string
 *                   example: "1.0.0"
 */
router.get("/health", resourceController.healthCheck);

/**
 * @openapi
 * /resources:
 *   post:
 *     summary: Create a new resource
 *     description: Adds a new educational resource to the library. The fields title, type, and url are required.
 *     tags:
 *       - Resources
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - type
 *               - url
 *             properties:
 *               title:
 *                 type: string
 *                 description: Title of the resource
 *                 example: Node.js Best Practices
 *               type:
 *                 type: string
 *                 enum: [article, video, tutorial, documentation]
 *                 description: Category of the resource
 *                 example: article
 *               url:
 *                 type: string
 *                 description: URL linking to the resource
 *                 example: https://example.com/nodejs-best-practices
 *               description:
 *                 type: string
 *                 description: Brief description of the resource
 *                 example: A comprehensive guide to Node.js best practices
 *     responses:
 *       '201':
 *         description: Resource created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Resource created successfully
 *                 data:
 *                   $ref: '#/components/schemas/Resource'
 *       '400':
 *         description: Missing required fields (title, type, or url)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       '500':
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post("/resources", resourceController.createResource);

/**
 * @openapi
 * /resources/{id}:
 *   get:
 *     summary: Get a resource by ID
 *     description: Returns a single educational resource matching the provided ID.
 *     tags:
 *       - Resources
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: integer
 *         description: The numeric ID of the resource to retrieve
 *         example: 1
 *     responses:
 *       '200':
 *         description: Resource found and returned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Resource retrieved successfully
 *                 data:
 *                   $ref: '#/components/schemas/Resource'
 *       '400':
 *         description: Invalid ID supplied (not a number)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       '404':
 *         description: Resource not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       '500':
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get("/resources/:id", resourceController.getResource);

/**
 * @openapi
 * components:
 *   schemas:
 *     Resource:
 *       type: object
 *       required:
 *         - id
 *         - title
 *         - type
 *         - url
 *         - description
 *         - createdAt
 *       properties:
 *         id:
 *           type: integer
 *           description: Unique identifier for the resource
 *           example: 1
 *         title:
 *           type: string
 *           description: Title of the resource
 *           example: Express.js Guide
 *         type:
 *           type: string
 *           enum: [article, video, tutorial, documentation]
 *           description: Category of the resource
 *           example: documentation
 *         url:
 *           type: string
 *           description: URL linking to the resource
 *           example: https://expressjs.com/en/guide
 *         description:
 *           type: string
 *           description: Brief description of the resource
 *           example: Official Express.js documentation
 *         createdAt:
 *           type: string
 *           format: date-time
 *           description: ISO 8601 timestamp of when the resource was created
 *           example: "2024-01-15T10:30:00.000Z"
 *     Error:
 *       type: object
 *       required:
 *         - message
 *       properties:
 *         message:
 *           type: string
 *           description: Human-readable error message
 *           example: Resource with ID 99 not found
 */
export default router;