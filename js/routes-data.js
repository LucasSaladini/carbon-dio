/**
 * Database of Brazilian routes and utility methods for the CO2 Emissions Calculator.
 * Defines a single global object: RoutesDB
 */
const RoutesDB = {
    /**
     * Array of popular Brazilian routes.
     * Each route object contains:
     * - origin: string (City Name, State Abbreviation)
     * - destination: string (City Name, State Abbreviation)
     * - distanceKm: number (Distance in kilometers)
     */
    routes: [
        // Capital to Capital Connections
        { origin: "São Paulo, SP", destination: "Rio de Janeiro, RJ", distanceKm: 430 },
        { origin: "São Paulo, SP", destination: "Brasília, DF", distanceKm: 1015 },
        { origin: "São Paulo, SP", destination: "Belo Horizonte, MG", distanceKm: 586 },
        { origin: "São Paulo, SP", destination: "Curitiba, PR", distanceKm: 408 },
        { origin: "São Paulo, SP", destination: "Porto Alegre, RS", distanceKm: 1109 },
        { origin: "São Paulo, SP", destination: "Salvador, BA", distanceKm: 1962 },
        { origin: "São Paulo, SP", destination: "Recife, PE", distanceKm: 2660 },
        { origin: "São Paulo, SP", destination: "Fortaleza, CE", distanceKm: 3120 },
        { origin: "Rio de Janeiro, RJ", destination: "Brasília, DF", distanceKm: 1148 },
        { origin: "Rio de Janeiro, RJ", destination: "Belo Horizonte, MG", distanceKm: 434 },
        { origin: "Rio de Janeiro, RJ", destination: "Salvador, BA", distanceKm: 1649 },
        { origin: "Belo Horizonte, MG", destination: "Brasília, DF", distanceKm: 716 },
        { origin: "Brasília, DF", destination: "Salvador, BA", distanceKm: 1446 },
        { origin: "Brasília, DF", destination: "Goiânia, GO", distanceKm: 209 },
        { origin: "Curitiba, PR", destination: "Florianópolis, SC", distanceKm: 300 },
        { origin: "Curitiba, PR", destination: "Porto Alegre, RS", distanceKm: 711 },
        { origin: "Recife, PE", destination: "Salvador, BA", distanceKm: 839 },
        { origin: "Recife, PE", destination: "Fortaleza, CE", distanceKm: 800 },
        { origin: "Fortaleza, CE", destination: "Salvador, BA", distanceKm: 1389 },
        { origin: "Belém, PA", destination: "Manaus, AM", distanceKm: 1292 },
        { origin: "Belém, PA", destination: "São Luís, MA", distanceKm: 806 },
        { origin: "Manaus, AM", destination: "Boa Vista, RR", distanceKm: 785 },
        { origin: "Cuiabá, MT", destination: "Campo Grande, MS", distanceKm: 694 },
        { origin: "Cuiabá, MT", destination: "Goiânia, GO", distanceKm: 890 },

        // Major Regional / Intercity Routes
        { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKm: 95 },
        { origin: "São Paulo, SP", destination: "Santos, SP", distanceKm: 72 },
        { origin: "São Paulo, SP", destination: "São José dos Campos, SP", distanceKm: 94 },
        { origin: "São Paulo, SP", destination: "Ribeirão Preto, SP", distanceKm: 315 },
        { origin: "Rio de Janeiro, RJ", destination: "Niterói, RJ", distanceKm: 13 },
        { origin: "Rio de Janeiro, RJ", destination: "Petrópolis, RJ", distanceKm: 68 },
        { origin: "Rio de Janeiro, RJ", destination: "Cabo Frio, RJ", distanceKm: 155 },
        { origin: "Belo Horizonte, MG", destination: "Ouro Preto, MG", distanceKm: 100 },
        { origin: "Belo Horizonte, MG", destination: "Uberlândia, MG", distanceKm: 537 },
        { origin: "Porto Alegre, RS", destination: "Gramado, RS", distanceKm: 125 },
        { origin: "Porto Alegre, RS", destination: "Caxias do Sul, RS", distanceKm: 128 },
        { origin: "Salvador, BA", destination: "Feira de Santana, BA", distanceKm: 116 },
        { origin: "Recife, PE", destination: "Caruaru, PE", distanceKm: 135 },
        { origin: "Londrina, PR", destination: "Maringá, PR", distanceKm: 98 },
        { origin: "Joinville, SC", destination: "Blumenau, SC", distanceKm: 100 }
    ],

    /**
     * Extracts all unique cities from the routes list, sorted alphabetically.
     * @returns {string[]} Sorted array of unique city names
     */
    getAllCities: function() {
        const cities = new Set();
        this.routes.forEach(route => {
            if (route.origin) cities.add(route.origin);
            if (route.destination) cities.add(route.destination);
        });
        return Array.from(cities).sort((a, b) => a.localeCompare(b, 'pt-BR'));
    },

    /**
     * Finds the distance between two cities.
     * Searches in both directions (origin -> destination and destination -> origin)
     * and normalizes input city names by trimming and ignoring casing.
     * @param {string} origin Name of the origin city
     * @param {string} destination Name of the destination city
     * @returns {number|null} Distance in kilometers or null if route is not found
     */
    findDistance: function(origin, destination) {
        if (!origin || !destination) return null;

        const normOrigin = origin.trim().toLowerCase();
        const normDest = destination.trim().toLowerCase();

        const route = this.routes.find(r => {
            if (!r.origin || !r.destination) return false;
            const rOrigin = r.origin.trim().toLowerCase();
            const rDest = r.destination.trim().toLowerCase();

            return (rOrigin === normOrigin && rDest === normDest) ||
                   (rOrigin === normDest && rDest === normOrigin);
        });

        return route ? route.distanceKm : null;
    }
};
