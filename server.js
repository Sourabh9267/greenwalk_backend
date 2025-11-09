require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// --- Initialize App ---
const app = express();

// --- Connect to Database ---
connectDB();

// --- Middleware ---
// CORS: Allows our React frontend to communicate with this backend
app.use(cors({ origin: process.env.CLIENT_URL }));
// Body Parser: Allows us to accept JSON data in the request body
app.use(express.json());

// --- API Routes ---
app.get('/', (req, res) => {
  res.send('GreenWalk API is running...');
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/emissions', require('./routes/emissions')); // We will uncomment this in the next step

// --- Listener ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));