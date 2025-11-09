// Using more detailed factors from the project's data.js for India ('IN')
const factors = {
    // Energy
    electricity_grid_intensity: 0.71, // kg CO2e/kWh
    lpg_litre: 1.55,                  // kg CO2e/Litre

    // Transport
    car_petrol_km: 0.19,              // kg CO2e/km
    bus_km: 0.10,                     // kg CO2e/km
    train_local_km: 0.05,             // kg CO2e/km

    // Flights (per return trip) - simplified from per-km factors for easier input
    // Assuming typical distances from data.js
    // Domestic: 600km each way * 2 * 0.26 kg/km = 312 kg
    // Short-haul Int'l: 1800km each way * 2 * 0.19 kg/km = 684 kg
    // Long-haul Int'l: 7000km each way * 2 * 0.16 kg/km = 2240 kg
    flight_domestic_return: 312,
    flight_short_return: 684,
    flight_long_return: 2240,

    // Food (daily emission estimate)
    food_heavy_meat_daily: 4.5,
    food_medium_meat_daily: 2.5,
    food_low_meat_daily: 1.8,
    food_vegetarian_daily: 1.2,
    food_vegan_daily: 0.8,
    
    // Lifestyle
    fashion_spending_factor: 0.035,
};

exports.calculateSingleEmission = (category, details) => {
    let emission = 0;
    try {
        switch (category) {
            case 'Energy':
                emission = (parseFloat(details.electricity) || 0) * factors.electricity_grid_intensity +
                           (parseFloat(details.lpg) || 0) * factors.lpg_litre;
                break;

            case 'Travel':
                emission = (parseFloat(details.carDistance) || 0) * factors.car_petrol_km +
                           (parseFloat(details.busDistance) || 0) * factors.bus_km +
                           (parseFloat(details.trainDistance) || 0) * factors.train_local_km;
                break;
            
            case 'Flights':
                const trips = parseInt(details.trips, 10) || 0;
                const flightType = details.flightType || 'domestic'; // e.g., 'domestic', 'short', 'long'
                if (flightType === 'domestic') emission = trips * factors.flight_domestic_return;
                else if (flightType === 'short') emission = trips * factors.flight_short_return;
                else if (flightType === 'long') emission = trips * factors.flight_long_return;
                break;

            case 'Food':
                const dietType = details.dietType || 'medium_meat';
                emission = factors[`food_${dietType}_daily`] || 0;
                break;

            case 'Fashion':
                emission = (parseFloat(details.spending) || 0) * factors.fashion_spending_factor;
                break;
            
            case 'Other':
                emission = parseFloat(details.co2) || 0;
                break;
        }
        return parseFloat(emission.toFixed(2));
    } catch (error) {
        console.error("Calculation Error:", error);
        return 0;
    }
};