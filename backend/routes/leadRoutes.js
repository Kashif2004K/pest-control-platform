import express from 'express';
import Lead from '../models/Lead.js';

const router = express.Router();

// POST /api/leads - Create a new lead intake entry
router.post('/', async (req, res) => {
  try {
    const { name, phone, pestType, urgency } = req.body;

    // Create and save entry into MongoDB
    const newLead = new Lead({ name, phone, pestType, urgency });
    const savedLead = await newLead.save();

    // Send data back as a success confirmation
    res.status(201).json({
      success: true,
      message: 'Lead captured and saved to database successfully!',
      data: savedLead
    });
  } catch (error) {
    console.error('Error saving lead:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to save lead data'
    });
  }
});

export default router;