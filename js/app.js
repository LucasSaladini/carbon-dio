/**
 * Main application logic and event handling for the CO2 Emissions Calculator.
 */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Populate the city datalist autocomplete options
    if (typeof CONFIG !== 'undefined' && CONFIG.populateDatalist) {
        CONFIG.populateDatalist();
    }

    // 2. Set up the automated/manual distance input autofill logic
    if (typeof CONFIG !== 'undefined' && CONFIG.setupDistanceAutofill) {
        CONFIG.setupDistanceAutofill();
    }

    // 3. Get the main form element
    const form = document.getElementById("calculator-form");
    
    if (form) {
        // 4. Add the submit event listener to the calculator form
        form.addEventListener("submit", handleFormSubmit);
    }

    // 5. Log initialization confirmation
    console.log("Calculadora inicializada!");
});

/**
 * Handles the submit event of the calculator form.
 * Performs validation, simulates API processing with loading states,
 * and renders result metrics.
 * @param {Event} e The form submit event object
 */
function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;

    // 1. Retrieve and normalize values from the form inputs
    const origin = document.getElementById("origin").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const distanceVal = document.getElementById("distance").value;
    const distance = parseFloat(distanceVal);

    // Get checked radio button value for the transport mode
    const modeRadio = form.querySelector('input[name="transporte"]:checked');
    const transportMode = modeRadio ? modeRadio.value : null;

    // 2. Validate form inputs
    if (!origin || !destination || isNaN(distance) || !transportMode) {
        alert("Por favor, preencha todos os campos obrigatórios.");
        return;
    }

    if (distance <= 0) {
        alert("A distância deve ser um valor maior do que zero.");
        return;
    }

    // 3. Get the submit button element to trigger loading animations
    const submitButton = form.querySelector('.calculator-form__submit-button');

    // 4. Show loading indicator and disable submit button
    if (typeof UI !== 'undefined' && UI.showLoading) {
        UI.showLoading(submitButton);
    }

    // 5. Hide any previous calculation results in case of re-calculations
    if (typeof UI !== 'undefined') {
        UI.hideElement("results");
        UI.hideElement("comparison");
        UI.hideElement("carbon-credits");
    }

    // 6. Simulate API/processing latency with a 1500ms timeout
    setTimeout(() => {
        try {
            if (typeof Calculator === 'undefined' || typeof UI === 'undefined') {
                throw new Error("Módulos Calculator ou UI não foram carregados corretamente.");
            }

            // A. Calculate emissions for selected mode
            const emission = Calculator.calculateEmission(distance, transportMode);

            // B. Calculate car baseline emissions
            const carEmission = Calculator.calculateEmission(distance, 'car');

            // C. Calculate savings compared to a car
            const savings = Calculator.calculateSavings(emission, carEmission);

            // D. Calculate comparisons across all transport modes
            const comparisonModes = Calculator.calculateAllModes(distance);

            // E. Calculate carbon credits and financial pricing estimate
            const credits = Calculator.calculateCarbonCredits(emission);
            const priceEstimate = Calculator.estimateCreditPrice(credits);

            // F. Build data objects for rendering results
            const resultsData = {
                origin: origin,
                destination: destination,
                distance: distance,
                emission: emission,
                mode: transportMode,
                savings: savings
            };

            const creditsData = {
                credits: credits,
                price: priceEstimate
            };

            // G. Render results HTML and inject into results sections
            const resultsHtml = UI.renderResults(resultsData);
            document.getElementById("results-content").innerHTML = resultsHtml;

            const comparisonHtml = UI.renderComparison(comparisonModes, transportMode);
            document.getElementById("comparison-content").innerHTML = comparisonHtml;

            const creditsHtml = UI.renderCarbonCredits(creditsData);
            document.getElementById("carbon-credits-content").innerHTML = creditsHtml;

            // H. Reveal results panels
            UI.showElement("results");
            UI.showElement("comparison");
            UI.showElement("carbon-credits");

            // I. Scroll smoothly to the results section
            UI.scrollToElement("results");

        } catch (error) {
            console.error("Erro durante o processamento dos cálculos:", error);
            alert("Ocorreu um erro ao calcular a emissão de CO2. Por favor, tente novamente.");
        } finally {
            // J. Restore original state of the submit button
            if (typeof UI !== 'undefined' && UI.hideLoading) {
                UI.hideLoading(submitButton);
            }
        }
    }, 1500);
}
