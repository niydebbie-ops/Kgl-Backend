const express = require('express');
const router = express.Router();
const Procurement = require('../models/Procurement');
const authMiddleware = require('../utils/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Procurement
 *   description: Procurement management
 */

/**
 * @swagger
 * /procurement:
 *   post:
 *     summary: Record procurement (Managers only)
 *     tags: [Procurement]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               produceName:
 *                 type: string
 *                 example: Maize
 *               produceType:
 *                 type: string
 *                 example: Grain
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2026-02-13
 *               time:
 *                 type: string
 *                 example: "08:30"
 *               tonnageKg:
 *                 type: number
 *                 example: 200
 *               costUgx:
 *                 type: number
 *                 example: 150000
 *               dealerName:
 *                 type: string
 *                 example: JohnFarm
 *               branch:
 *                 type: string
 *                 enum: [Maganjo, Matugga]
 *                 example: Maganjo
 *               contact:
 *                 type: string
 *                 example: "0701234567"
 *               sellingPrice:
 *                 type: number
 *                 example: 2000
 *     responses:
 *       201:
 *         description: Procurement recorded successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "Procurement recorded successfully"
 *               data:
 *                 produceName: "Maize"
 *                 tonnageKg: 200
 *                 costUgx: 150000
 *                 branch: "Maganjo"
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden (Managers only)
 *
 *   get:
 *     summary: Get all procurements
 *     tags: [Procurement]
 *     responses:
 *       200:
 *         description: List of procurements
 *       500:
 *         description: Server error
 */

// POST: Record procurement (Managers only)
router.post('/', authMiddleware(['Manager']), async (req, res) => {
  try {
    console.log("Incoming procurement:", req.body); // ✅ debug log
    const procurement = new Procurement(req.body);
    await procurement.save();
    res.status(201).json({ message: 'Procurement recorded successfully', data: procurement });
  } catch (error) {
    res.status(400).json({ message: 'Error recording procurement', error: error.message });
  }
});

// GET: List all procurements
router.get('/', async (req, res) => {
  try {
    const procurements = await Procurement.find();
    res.status(200).json(procurements);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching procurements', error: error.message });
  }
});

module.exports = router;
