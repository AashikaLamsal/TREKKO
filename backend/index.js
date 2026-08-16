
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Middleware
const errorHandler = require('./middleware/errorHandler');

// Routes
const trekRoutes = require('./routes/trekRoutes');
const gemRoutes = require('./routes/gemRoutes');
const userRoutes = require('./routes/userRoutes');
const utilityRoutes = require('./routes/utilityRoutes');
const adminRoutes = require('./routes/adminRoutes');
const itineraryRoutes = require('./routes/itineraryRoutes');
const staffRoutes = require('./routes/staffRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

// Global Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Root route for server verification
app.get('/', (req, res) => {
    res.send('<h1>🏔️ Trekko Backend is Online! (Modular Mode)</h1><p>The API is now running in a professional multi-layer architecture.</p>');
});

// --- API ROUTES REGISTRATION ---
app.use('/api/treks', trekRoutes);
app.use('/api/gems', gemRoutes);
app.use('/api', userRoutes);         // Handles /api/login, /api/register, /api/reviews etc.
app.use('/api', utilityRoutes);      // Handles /api/categories, /api/search
app.use('/api/admin', adminRoutes);
app.use('/api/itinerary', itineraryRoutes);
app.use('/api/guides-porters', staffRoutes);
app.use('/api/bookings', bookingRoutes);

// --- ERROR HANDLING ---
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
    console.log(`
🚀 Trekko Server Started!
📍 Port: ${PORT}
🏗️  Architecture: Routes -> Controllers -> Services
✅ Environment: ${process.env.NODE_ENV || 'production'}
    `);
});
