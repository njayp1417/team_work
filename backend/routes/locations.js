const express = require('express');
const router = express.Router();

// TODO: Joshua — connect this to Supabase
// GET /api/locations — return all online driver locations
router.get('/', (req, res) => {
  res.json({ message: 'Locations endpoint ready — Joshua connects Supabase here' });
});

// POST /api/locations/update — update a driver's location
router.post('/update', (req, res) => {
  const { driver_id, latitude, longitude } = req.body;
  res.json({ message: 'Location update endpoint ready', received: { driver_id, latitude, longitude } });
});

module.exports = router;
