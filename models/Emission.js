const mongoose = require('mongoose');
const emissionSchema = new mongoose.Schema({
userId: {
type: mongoose.Schema.Types.ObjectId,
ref: 'User',
required: true,
},
date: {
type: Date,
required: true,
},
// We use more generic categories from the project plan
category: {
type: String,
required: true,
enum: ['Travel', 'Food', 'Energy', 'Fashion', 'Other'],
},
// The final calculated value
co2Emission: {
type: Number,
required: true,
},
// The raw input from the user for transparency and future recalculations
details: {
type: Object,
required: true,
},
}, {
timestamps: true,
});
const Emission = mongoose.model('Emission', emissionSchema);
module.exports = Emission;