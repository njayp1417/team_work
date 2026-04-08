const express = require('express');
const router = express.Router();

// TODO: Joshua — connect this to Supabase
// GET /api/routes — return all routes
router.get('/', (req, res) => {
  res.json({ message: 'Routes endpoint ready — Joshua connects Supabase here' });
});

module.exports = router;
