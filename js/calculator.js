/**
 * Calculations module for the CO2 Emissions Calculator.
 * Defines a single global object: Calculator
 */
const Calculator = {
    /**
     * Calculates the CO2 emission in kg for a given distance and mode of transport.
     * @param {number} distanceKm Distance traveled in kilometers
     * @param {string} transportMode Key of the transport mode (e.g., 'car', 'bus')
     * @returns {number} Rounded CO2 emission in kg (2 decimal places)
     */
    calculateEmission: function(distanceKm, transportMode) {
        if (typeof CONFIG === 'undefined' || !CONFIG.MISSION_FACTORS) return 0;
        const factor = CONFIG.MISSION_FACTORS[transportMode] ?? 0;
        const emission = distanceKm * factor;
        return parseFloat(emission.toFixed(2));
    },

    /**
     * Calculates and compares emissions for all available transport modes.
     * Compares each mode's emissions against 'car' as the baseline.
     * @param {number} distanceKm Distance traveled in kilometers
     * @returns {Array<{mode: string, emission: number, percetageVsCar: number}>} Sorted array of results
     */
    calculateAllModes: function(distanceKm) {
        if (typeof CONFIG === 'undefined' || !CONFIG.MISSION_FACTORS) return [];
        const results = [];
        
        // Calculate the baseline emission (car)
        const carEmission = this.calculateEmission(distanceKm, 'car');

        // Loop through all configured transport modes
        for (const mode in CONFIG.MISSION_FACTORS) {
            const emission = this.calculateEmission(distanceKm, mode);
            
            // Calculate percentage relative to the car baseline.
            // If carEmission is 0 (unlikely with factor 0.12), fallback to 0.
            let percentageVsCar = 0;
            if (carEmission > 0) {
                percentageVsCar = (emission / carEmission) * 100;
            }

            results.push({
                mode: mode,
                emission: emission,
                percetageVsCar: parseFloat(percentageVsCar.toFixed(2))
            });
        }

        // Sort results by emission amount (lowest first)
        return results.sort((a, b) => a.emission - b.emission);
    },

    /**
     * Calculates the savings in kg and percentage of a mode vs a baseline.
     * @param {number} emission CO2 emission of chosen mode
     * @param {number} baselineEmission CO2 emission of baseline mode (usually car)
     * @returns {{savedKg: number, percentage: number}} Savings object
     */
    calculateSavings: function(emission, baselineEmission) {
        const saved = baselineEmission - emission;
        const percentage = baselineEmission > 0 ? (saved / baselineEmission) * 100 : 0;

        return {
            savedKg: parseFloat(saved.toFixed(2)),
            percentage: parseFloat(percentage.toFixed(2))
            
        };
    },

    /**
     * Calculates the equivalent carbon credits for a given amount of emissions.
     * @param {number} emissionKg Amount of CO2 in kilograms
     * @returns {number} Carbon credits rounded to 4 decimal places
     */
    calculateCarbonCredits: function(emissionKg) {
        if (typeof CONFIG === 'undefined' || !CONFIG.CARBON_CREDIT) return 0;
        const divisor = CONFIG.CARBON_CREDIT.KG_PER_CREDIT || 1000;
        const credits = emissionKg / divisor;
        return parseFloat(credits.toFixed(4));
    },

    /**
     * Estimates the cost/value of the calculated carbon credits in BRL.
     * Calculates min, max, and average prices.
     * @param {number} credits Number of carbon credits
     * @returns {{min: number, max: number, average: number}} Price estimations rounded to 2 decimal places
     */
    estimateCreditPrice: function(credits) {
        if (typeof CONFIG === 'undefined' || !CONFIG.CARBON_CREDIT) {
            return { min: 0, max: 0, average: 0 };
        }
        const minPrice = CONFIG.CARBON_CREDIT.PRICE_MIN_BRL || 50;
        const maxPrice = CONFIG.CARBON_CREDIT.PRICE_MAX_BRL || 150;
        const avgPrice = (minPrice + maxPrice) / 2;

        const min = credits * minPrice;
        const max = credits * maxPrice;
        const average = credits * avgPrice;

        return {
            min: parseFloat(min.toFixed(2)),
            max: parseFloat(max.toFixed(2)),
            average: parseFloat(average.toFixed(2))
        };
    }
};
