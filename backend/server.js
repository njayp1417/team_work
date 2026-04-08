const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'OOU BusTracker API is running' });
});

// Route placeholders — Joshua will build these out in his task
app.use('/api/routes', require('./routes/routes'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/driver', require('./routes/driver'));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
