const { getDepots } = require('../services/depotService');
const { getVehicles } = require('../services/vehicleService');
const { optimizeDepotTasks } = require('../services/optimizationService');
const Log = require('../../../logging_middleware/log');

const optimizeMaintenance = async (req, res) => {

    try {
        Log("backend", "info", "controller", "Optimization process started");

        const depots = await getDepots();
        const vehicles = await getVehicles();

        const results = depots.map(depot => {
            return {
                depotId: depot.ID,
                mechanicHours: depot.MechanicHours,
                ...optimizeDepotTasks(vehicles, depot.MechanicHours)
            };
        });

        Log("backend", "info", "controller", "Optimization process completed successfully");

        return res.json({
            success: true,
            results
        });

    } catch (error) {

        Log("backend", "error", "controller", `Optimization failed: ${error.message}`);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    optimizeMaintenance
};