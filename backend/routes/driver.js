const express = require('express');
const router = express.Router();

// TODO: Joshua — connect this to Supabase
// POST /api/driver/status — set driver online or offline
router.post('/status', (req, res) => {
  const { driver_id, is_online } = req.body;
  res.json({ message: 'Driver status endpoint ready', received: { driver_id, is_online } });
});

module.exports = router;
