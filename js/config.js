/**
 * Configuration and UI setup utilities for the CO2 Emissions Calculator.
 * Defines a single global object: CONFIG
 */
const CONFIG = {
    // Emission factors in kg CO2 per km
    MISSION_FACTORS: {
        bicycle: 0,
        car: 0.12,
        bus: 0.089,
        truck: 0.96
    },

    // Metadata for each transport mode
    TRANSPORT_MODES: {
        bicycle: {
            label: "Bicicleta",
            icon: "🚲",
            color: "#4caf50"
        },
        car: {
            label: "Carro",
            icon: "🚗",
            color: "#2196f3"
        },
        bus: {
            label: "Ônibus",
            icon: "🚌",
            color: "#ff9800"
        },
        truck: {
            label: "Caminhão",
            icon: "🚚",
            color: "#f44336"
        }
    },

    // Carbon credit offsets metadata
    CARBON_CREDIT: {
        KG_PER_CREDIT: 1000,
        PRICE_MIN_BRL: 50,
        PRICE_MAX_BRL: 150
    },

    /**
     * Populates the HTML datalist with unique cities from RoutesDB.
     */
    populateDatalist: function () {
        if (typeof RoutesDB === 'undefined') return;
        const citiesList = document.getElementById("cities-list");
        if (!citiesList) return;

        // Clear existing options
        citiesList.innerHTML = "";

        const cities = RoutesDB.getAllCities();
        cities.forEach(city => {
            const option = document.createElement("option");
            option.value = city;
            citiesList.appendChild(option);
        });
    },

    /**
     * Sets up event listeners for distance auto-filling based on origin,
     * destination, and the manual entry checkbox.
     */
    setupDistanceAutofill: function () {
        const originInput = document.getElementById("origin");
        const destinationInput = document.getElementById("destination");
        const distanceInput = document.getElementById("distance");
        const manualCheckbox = document.getElementById("manual-distance");
        const helperText = document.querySelector(".calculator-form__helper-text");

        if (!originInput || !destinationInput || !distanceInput || !manualCheckbox || !helperText) {
            return;
        }

        const updateDistance = () => {
            // Do not autofill if manual input is enabled
            if (manualCheckbox.checked) return;

            const origin = originInput.value.trim();
            const destination = destinationInput.value.trim();

            if (origin && destination) {
                const distance = RoutesDB.findDistance(origin, destination);
                if (distance !== null) {
                    distanceInput.value = distance;
                    distanceInput.readOnly = true;
                    distanceInput.disabled = false;
                    helperText.textContent = "Rota encontrada! Distância preenchida automaticamente.";
                    helperText.style.color = "#4caf50";
                } else {
                    distanceInput.value = "";
                    distanceInput.disabled = true;
                    helperText.textContent = "Rota não cadastrada. Marque 'inserir distância manualmente'.";
                    helperText.style.color = "#cf6679";
                }
            } else {
                distanceInput.value = "";
                distanceInput.disabled = true;
                helperText.textContent = "A distância será preenchida automaticamente";
                helperText.style.color = "";
            }
        };

        // Add 'change' and 'input' event listeners to origin and destination inputs
        originInput.addEventListener("change", updateDistance);
        destinationInput.addEventListener("change", updateDistance);
        originInput.addEventListener("input", updateDistance);
        destinationInput.addEventListener("input", updateDistance);

        // Add 'change' listener to manual checkbox
        manualCheckbox.addEventListener("change", () => {
            if (manualCheckbox.checked) {
                distanceInput.readOnly = false;
                distanceInput.disabled = false;
                distanceInput.focus();
                helperText.textContent = "Insira a distância em quilômetros manualmente.";
                helperText.style.color = "";
            } else {
                updateDistance();
            }
        });
    }
};
