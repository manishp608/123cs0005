const api = require('../config/axiosConfig');
const Log = require('../../../logging_middleware/log');

const getDepots = async () => {

    try {
        Log("backend", "info", "service", "Fetching depots from external API");

        const res = await api.get('/depots');

        Log("backend", "info", "service", `Depots fetched successfully (${res.data.depots.length})`);

        return res.data.depots;

    } catch (error) {

        Log(
            "backend",
            "error",
            "service",
            `Failed to fetch depots: ${error.response?.data?.message || error.message}`
        );

        throw error;
    }
};

module.exports = {
    getDepots
};