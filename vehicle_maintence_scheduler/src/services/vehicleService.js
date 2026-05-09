const api = require('../config/axiosConfig');
const Log = require('../../../logging_middleware/log');

const getVehicles = async () => {

    try {
        Log("backend", "info", "service", "Fetching vehicles from external API");

        const response = await api.get('/vehicles');

        Log(
            "backend",
            "info",
            "service",
            `Vehicles fetched successfully (${response.data.vehicles.length})`
        );

        return response.data.vehicles;

    } catch (err) {

        Log(
            "backend",
            "error",
            "service",
            `Failed to fetch vehicles: ${err.response?.data?.message || err.message}`
        );

        return [];
    }
};

module.exports = {
    getVehicles
};