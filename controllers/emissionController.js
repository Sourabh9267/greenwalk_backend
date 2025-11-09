const Emission = require('../models/Emission');
const User = require('../models/User');
const { calculateSingleEmission } = require('../utils/calculationEngine');

// @desc   Add a new emission record
// @route  POST /api/emissions
exports.addEmission = async (req, res) => {
    // date: "YYYY-MM-DD", category: "Travel", details: { carDistance: 50, ... }
    const { date, category, details } = req.body;

    if (!date || !category || !details) {
        return res.status(400).json({ message: 'Please provide date, category, and details' });
    }

    try {
        // Use our calculation engine to get the final CO2 value
        const co2Emission = calculateSingleEmission(category, details);

        const emission = new Emission({
            userId: req.user.id, // req.user is attached by our 'protect' middleware
            date,
            category,
            details,
            co2Emission
        });
        
        const createdEmission = await emission.save();
        
        // IMPORTANT: Update the user's last log date
        await User.findByIdAndUpdate(req.user.id, { lastEmissionLogDate: new Date() });

        res.status(201).json(createdEmission);
    } catch (error) {
        console.error('Error adding emission:', error);
        res.status(500).json({ message: 'Server Error: ' + error.message });
    }
};

// @desc   Get emission data grouped by category for the logged-in user
// @route  GET /api/emissions/by-category
exports.getByCategory = async (req, res) => {
    try {
        // Aggregation pipeline to group and sum emissions by category
        const emissionsByCategory = await Emission.aggregate([
            // Stage 1: Match documents for the logged-in user
            { $match: { userId: req.user._id } },
            // Stage 2: Group by the 'category' field and sum the 'co2Emission'
            { $group: { 
                _id: '$category', 
                totalCO2: { $sum: '$co2Emission' } 
            } },
            // Stage 3: Project to a more friendly format for charting libraries
            { $project: { 
                name: '$_id', // Rename _id to name
                value: { $round: ['$totalCO2', 2] }, // Round the total to 2 decimal places
                _id: 0 // Exclude the original _id field
            } }
        ]);
        res.status(200).json(emissionsByCategory);
    } catch (error) {
        console.error('Error fetching by category:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// --- PLACEHOLDER FUNCTIONS ---
// We will build these out later as we develop the dashboard

// @desc   Get aggregated stats (min, max, avg, total) for a date range
// @route  GET /api/emissions/summary
exports.getSummary = async (req, res) => {
    res.status(200).json({ message: 'Summary endpoint is a work in progress.' });
};

// @desc   Get time-series data for the line chart
// @route  GET /api/emissions/over-time
exports.getOverTime = async (req, res) => {
    res.status(200).json({ message: 'Over-time endpoint is a work in progress.' });
};