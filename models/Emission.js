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
  category: {
    type: String,
    required: true,
    // Add 'Flights' to the list of allowed values
    enum: ['Travel', 'Food', 'Energy', 'Fashion', 'Flights', 'Other'],
  },
  co2Emission: {
    type: Number,
    required: true,
  },
  details: {
    type: Object,
    required: true,
  },
}, {
  timestamps: true,
});

const Emission = mongoose.model('Emission', emissionSchema);
module.exports = Emission;