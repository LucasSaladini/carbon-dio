/**
 * UI Rendering and helper methods for the CO2 Emissions Calculator.
 * Defines a single global object: UI
 */
const UI = {
    /**
     * Formats a number to Portuguese (Brazil) notation with fixed decimals.
     * @param {number} number The numeric value to format
     * @param {number} decimals Number of decimal places
     * @returns {string} Formatted number string
     */
    formatNumber: function(number, decimals) {
        if (isNaN(number)) return "0";
        return parseFloat(number).toLocaleString('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        });
    },

    /**
     * Formats a number as currency (BRL).
     * @param {number} value The value to format
     * @returns {string} Formatted currency string, e.g., "R$1.234,56"
     */
    formatCurrency: function(value) {
        if (isNaN(value)) return "R$0,00";
        // Format using standard Brazilian locale, then remove the non-breaking space
        const formatted = parseFloat(value).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
        return formatted.replace(/\u00a0/g, '');
    },

    /**
     * Removes the 'hidden' class from a DOM element.
     * @param {string} elementId ID of the element to show
     */
    showElement: function(elementId) {
        const el = document.getElementById(elementId);
        if (el) el.classList.remove('hidden');
    },

    /**
     * Adds the 'hidden' class to a DOM element.
     * @param {string} elementId ID of the element to hide
     */
    hideElement: function(elementId) {
        const el = document.getElementById(elementId);
        if (el) el.classList.add('hidden');
    },

    /**
     * Smoothly scrolls the window to the target element.
     * @param {string} elementId ID of the element to scroll to
     */
    scrollToElement: function(elementId) {
        const el = document.getElementById(elementId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    },

    /**
     * Generates HTML layout for the result cards section.
     * @param {{origin: string, destination: string, distance: number, emission: number, mode: string, savings: {savedKg: number, percentage: number}}} data
     * @returns {string} HTML string
     */
    renderResults: function(data) {
        const modeMetadata = (typeof CONFIG !== 'undefined' && CONFIG.TRANSPORT_MODES) 
            ? CONFIG.TRANSPORT_MODES[data.mode] 
            : { label: data.mode, icon: "🚗", color: "#66bb6a" };

        let savingsHtml = "";
        if (data.mode !== 'car' && data.savings && data.savings.savedKg > 0) {
            savingsHtml = `
                <div class="results__card results__card--savings">
                    <div class="results__card-icon">🌱</div>
                    <div class="results__card-body">
                        <span class="results__card-title">Economia de Carbono</span>
                        <span class="results__card-value">${this.formatNumber(data.savings.savedKg, 2)} kg</span>
                        <span class="results__card-helper">Menos ${this.formatNumber(data.savings.percentage, 2)}% de emissões em relação ao Carro.</span>
                    </div>
                </div>
            `;
        }

        return `
            <div class="results__grid">
                <!-- Rota Card -->
                <div class="results__card results__card--route">
                    <div class="results__card-icon">📍</div>
                    <div class="results__card-body">
                        <span class="results__card-title">Trajeto da Viagem</span>
                        <span class="results__card-value results__card-value--small">${data.origin} ➔ ${data.destination}</span>
                    </div>
                </div>

                <!-- Distancia Card -->
                <div class="results__card results__card--distance">
                    <div class="results__card-icon">📏</div>
                    <div class="results__card-body">
                        <span class="results__card-title">Distância Total</span>
                        <span class="results__card-value">${this.formatNumber(data.distance, 2)} km</span>
                    </div>
                </div>

                <!-- Emissao Card -->
                <div class="results__card results__card--emission">
                    <div class="results__card-icon">🍃</div>
                    <div class="results__card-body">
                        <span class="results__card-title">Emissão de CO₂</span>
                        <span class="results__card-value">${this.formatNumber(data.emission, 2)} kg</span>
                        <span class="results__card-helper">Pegada de carbono estimada do transporte.</span>
                    </div>
                </div>

                <!-- Transporte Card -->
                <div class="results__card results__card--transport">
                    <div class="results__card-icon">${modeMetadata.icon}</div>
                    <div class="results__card-body">
                        <span class="results__card-title">Meio de Transporte</span>
                        <span class="results__card-value">${modeMetadata.label}</span>
                    </div>
                </div>

                <!-- Savings Card (If applicable) -->
                ${savingsHtml}
            </div>
        `;
    },

    /**
     * Generates Comparison HTML showing progress bars comparing all modes of transport.
     * @param {Array<{mode: string, emission: number, percetageVsCar: number}>} modesArray
     * @param {string} selectedMode
     * @returns {string} HTML string
     */
    renderComparison: function(modesArray, selectedMode) {
        // Find max emission in array to set 100% reference for progress bar width
        const maxEmission = Math.max(...modesArray.map(m => m.emission), 0.1); // Avoid division by zero

        let itemsHtml = "";
        modesArray.forEach(item => {
            const isSelected = item.mode === selectedMode;
            const meta = (typeof CONFIG !== 'undefined' && CONFIG.TRANSPORT_MODES)
                ? CONFIG.TRANSPORT_MODES[item.mode]
                : { label: item.mode, icon: "🚗", color: "#66bb6a" };

            // Determine percentage relative to maximum for bar width rendering
            const barWidthPercent = Math.min((item.emission / maxEmission) * 100, 100);

            // Determine bar color by percentage vs car: green (0-25%), yellow (25-75%), orange (75-100%), red (>100%)
            let colorClass = "comparison__bar--green";
            if (item.percetageVsCar > 100) {
                colorClass = "comparison__bar--red";
            } else if (item.percetageVsCar > 75) {
                colorClass = "comparison__bar--orange";
            } else if (item.percetageVsCar > 25) {
                colorClass = "comparison__bar--yellow";
            }

            itemsHtml += `
                <div class="comparison__item ${isSelected ? 'comparison__item--selected comparison_item--selected' : ''}">
                    <div class="comparison__header">
                        <span class="comparison__mode-info">
                            <span class="comparison__icon">${meta.icon}</span>
                            <span class="comparison__label">${meta.label}</span>
                            ${isSelected ? '<span class="comparison__badge">Selecionado</span>' : ''}
                        </span>
                        <span class="comparison__stats">
                            <strong class="comparison__emission-value">${this.formatNumber(item.emission, 2)} kg CO₂</strong>
                            <span class="comparison__percentage">${item.percetageVsCar}% vs Carro</span>
                        </span>
                    </div>
                    <div class="comparison__progress-track">
                        <div class="comparison__progress-bar ${colorClass}" style="width: ${barWidthPercent}%; background-color: ${meta.color}"></div>
                    </div>
                </div>
            `;
        });

        // Add a premium tip box at the end
        const tipBoxHtml = `
            <div class="comparison__tip-box">
                <span class="comparison__tip-icon">💡</span>
                <div class="comparison__tip-content">
                    <strong>Dica de Sustentabilidade:</strong>
                    Se possível, opte por meios de transporte alternativos como bicicleta ou transporte público (ônibus). 
                    Pequenas escolhas diárias causam um enorme impacto positivo na saúde ambiental coletiva!
                </div>
            </div>
        `;

        return `
            <div class="comparison__list">
                ${itemsHtml}
                ${tipBoxHtml}
            </div>
        `;
    },

    /**
     * Generates HTML layout representing Carbon Credit compensations and pricing estimates.
     * @param {{credits: number, price: {min: number, max: number, average: number}}} creditsData
     * @returns {string} HTML string
     */
    renderCarbonCredits: function(creditsData) {
        return `
            <div class="carbon-credits__container">
                <div class="carbon-credits__grid">
                    <!-- Créditos Necessários Card -->
                    <div class="carbon-credits__card">
                        <span class="carbon-credits__card-title">Créditos de Carbono Equivalentes</span>
                        <span class="carbon-credits__card-value">${this.formatNumber(creditsData.credits, 4)}</span>
                        <span class="carbon-credits__card-helper">1 crédito de carbono = 1.000 kg de CO₂ evitado/reduzido.</span>
                    </div>

                    <!-- Estimativa Financeira Card -->
                    <div class="carbon-credits__card">
                        <span class="carbon-credits__card-title">Custo Estimado de Compensação</span>
                        <span class="carbon-credits__card-value">${this.formatCurrency(creditsData.price.average)}</span>
                        <span class="carbon-credits__card-helper">Faixa esperada de mercado: <strong>${this.formatCurrency(creditsData.price.min)}</strong> a <strong>${this.formatCurrency(creditsData.price.max)}</strong>.</span>
                    </div>
                </div>

                <!-- Info Box explicando Créditos de Carbono -->
                <div class="carbon-credits__info-box">
                    <span class="carbon-credits__info-icon">❓</span>
                    <div class="carbon-credits__info-content">
                        <strong>O que são Créditos de Carbono?</strong>
                        São certificados digitais emitidos para projetos que evitam ou removem gases do efeito estufa da atmosfera. Comprando créditos, você financia iniciativas sustentáveis (como reflorestamento e energia limpa), neutralizando diretamente a pegada ecológica da sua viagem.
                    </div>
                </div>

                <!-- Botão de Ação -->
                <button type="button" class="carbon-credits__offset-button">
                    <span class="carbon-credits__btn-icon">🛒</span> Compensar Emissões
                </button>
            </div>
        `;
    },

    /**
     * Disables the submit button and shows loading text + CSS spinner.
     * @param {HTMLButtonElement} buttonElement The form submit button element
     */
    showLoading: function(buttonElement) {
        if (!buttonElement) return;
        buttonElement.dataset.originalText = buttonElement.innerHTML;
        buttonElement.disabled = true;
        buttonElement.innerHTML = '<span class="spinner"></span>Calculando...';
    },

    /**
     * Enables the submit button and restores its original content.
     * @param {HTMLButtonElement} buttonElement The form submit button element
     */
    hideLoading: function(buttonElement) {
        if (!buttonElement || !buttonElement.dataset.originalText) return;
        buttonElement.disabled = false;
        buttonElement.innerHTML = buttonElement.dataset.originalText;
    }
};
