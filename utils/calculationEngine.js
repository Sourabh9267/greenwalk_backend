// This engine is a simplified backend version of the client-side logic.
// For a production app, these factors should come from a database or a more robust source.
const factors = {
    // Energy Factors (Source: data.js for India 'IN')
    electricity_grid_intensity: 0.71, // kg CO2e/kWh
    lpg_litre: 1.55,                  // kg CO2e/Litre

    // Transport Factors (Source: data.js for India 'IN')
    car_petrol_km: 0.19,              // kg CO2e/km
    bus_km: 0.10,                     // kg CO2e/km
    train_local_km: 0.05,             // kg CO2e/km

    // Food & Lifestyle Factors (These are more complex, so we use broad estimates)
    // Assuming a medium-meat diet produces ~2.5kg CO2e/day. We convert from the spending factor.
    food_medium_meat_daily: 2.5,
    // Factor per unit of currency spent on 'Fashion'
    fashion_spending_factor: 0.035, // A generic factor for goods
};

exports.calculateSingleEmission = (category, details) => {
    let emission = 0;

    try {
        switch (category) {
            case 'Energy':
                const electricity = parseFloat(details.electricity) || 0;
                const lpg = parseFloat(details.lpg) || 0;
                emission = (electricity * factors.electricity_grid_intensity) + (lpg * factors.lpg_litre);
                break;

            case 'Travel':
                const carDistance = parseFloat(details.carDistance) || 0;
                const busDistance = parseFloat(details.busDistance) || 0;
                const trainDistance = parseFloat(details.trainDistance) || 0;
                emission = (carDistance * factors.car_petrol_km) + (busDistance * factors.bus_km) + (trainDistance * factors.train_local_km);
                break;
            
            case 'Food':
                // For simplicity, we assume the user provides a daily estimate
                const dietType = details.dietType || 'medium_meat';
                if (dietType === 'medium_meat') {
                    emission = factors.food_medium_meat_daily; // This is a daily emission
                }
                // More diet types can be added here
                break;

            case 'Fashion':
                const spending = parseFloat(details.spending) || 0;
                emission = spending * factors.fashion_spending_factor;
                break;
            
            case 'Other':
                // If the user provides a direct CO2 value for an 'Other' category
                emission = parseFloat(details.co2) || 0;
                break;

            default:
                emission = 0;
        }
        // Return the final value rounded to 2 decimal places
        return parseFloat(emission.toFixed(2));

    } catch (error) {
        console.error("Calculation Error:", error);
        return 0;
    }
};