const { getDepots } = require('../services/depotService');
const { getVehicles } = require('../services/vehicleService');
const { optimizeDepotTasks } = require('../services/optimizationService');

const optimizeMaintenance = async (req, res) => {

    try {
        const depots = await getDepots();

        const vehicles = await getVehicles();

        const results = [];

        for (const depot of depots) {

            const optimized = optimizeDepotTasks(
                vehicles,
                depot.MechanicHours
            );

            results.push({
                depotId: depot.ID,
                mechanicHours: depot.MechanicHours,
                ...optimized
            });
        }

        res.json({
            success: true,
            results
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    optimizeMaintenance
};