const express = require('express');
const router = express.Router();
const { CashSale, CreditSale } = require('../models/Sales');
const authMiddleware = require('../utils/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Sales
 *   description: Sales management
 */

/**
 * @swagger
 * /sales/cash:
 *   post:
 *     summary: Record a cash sale (Sales Agents only)
 *     tags: [Sales]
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
 *               tonnageKg:
 *                 type: number
 *                 example: 50
 *               amountPaid:
 *                 type: number
 *                 example: 100000
 *               buyerName:
 *                 type: string
 *                 example: BuyerX
 *               salesAgentName:
 *                 type: string
 *                 example: agent1
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2026-02-13
 *               time:
 *                 type: string
 *                 example: "09:00"
 *     responses:
 *       201:
 *         description: Cash sale recorded successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "Cash sale recorded successfully"
 *               data:
 *                 _id: "65cabc1234ef567890abcd12"
 *                 produceName: "Maize"
 *                 tonnageKg: 50
 *                 amountPaid: 100000
 *                 buyerName: "BuyerX"
 *                 salesAgentName: "agent1"
 *                 date: "2026-02-13"
 *                 time: "09:00"
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden (SalesAgent only)
 *
 *   get:
 *     summary: Get all cash sales
 *     tags: [Sales]
 *     responses:
 *       200:
 *         description: List of cash sales
 *       500:
 *         description: Server error
 *
 * /sales/credit:
 *   post:
 *     summary: Record a credit sale (Sales Agents only)
 *     tags: [Sales]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               buyerName:
 *                 type: string
 *                 example: BuyerY
 *               nationalId:
 *                 type: string
 *                 example: CF12345678
 *               location:
 *                 type: string
 *                 example: Kampala
 *               contact:
 *                 type: string
 *                 example: "0709876543"
 *               amountDue:
 *                 type: number
 *                 example: 250000
 *               salesAgentName:
 *                 type: string
 *                 example: agent2
 *               dueDate:
 *                 type: string
 *                 format: date
 *                 example: 2026-03-01
 *               produceName:
 *                 type: string
 *                 example: Beans
 *               produceType:
 *                 type: string
 *                 example: Legume
 *               tonnageKg:
 *                 type: number
 *                 example: 100
 *               dispatchDate:
 *                 type: string
 *                 format: date
 *                 example: 2026-02-14
 *     responses:
 *       201:
 *         description: Credit sale recorded successfully
 *         content:
 *           application/json:
 *             example:
 *               message: "Credit sale recorded successfully"
 *               data:
 *                 _id: "65cabc1234ef567890abcd34"
 *                 buyerName: "BuyerY"
 *                 nationalId: "CF12345678"
 *                 location: "Kampala"
 *                 contact: "0709876543"
 *                 amountDue: 250000
 *                 salesAgentName: "agent2"
 *                 dueDate: "2026-03-01"
 *                 produceName: "Beans"
 *                 produceType: "Legume"
 *                 tonnageKg: 100
 *                 dispatchDate: "2026-02-14"
 *       400:
 *         description: Validation error
 *       403:
 *         description: Forbidden (SalesAgent only)
 *
 *   get:
 *     summary: Get all credit sales
 *     tags: [Sales]
 *     responses:
 *       200:
 *         description: List of credit sales
 *       500:
 *         description: Server error
 */

// POST: Record cash sale (Sales Agents only)
router.post('/cash', authMiddleware(['SalesAgent']), async (req, res) => {
  try {
    console.log("Incoming cash sale:", req.body); // ✅ debug log
    const sale = new CashSale(req.body);
    await sale.save();
    res.status(201).json({ message: 'Cash sale recorded successfully', data: sale });
  } catch (error) {
    res.status(400).json({ message: 'Error recording cash sale', error: error.message });
  }
});

// GET: List all cash sales
router.get('/cash', async (req, res) => {
  try {
    const sales = await CashSale.find();
    res.status(200).json(sales);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cash sales', error: error.message });
  }
});

// POST: Record credit sale (Sales Agents only)
router.post('/credit', authMiddleware(['SalesAgent']), async (req, res) => {
  try {
    console.log("Incoming credit sale:", req.body); // ✅ debug log
    const sale = new CreditSale(req.body);
    await sale.save();
    res.status(201).json({ message: 'Credit sale recorded successfully', data: sale });
  } catch (error) {
    res.status(400).json({ message: 'Error recording credit sale', error: error.message });
  }
});

// GET: List all credit sales
router.get('/credit', async (req, res) => {
  try {
    const sales = await CreditSale.find();
    res.status(200).json(sales);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching credit sales', error: error.message });
  }
});

module.exports = router;
