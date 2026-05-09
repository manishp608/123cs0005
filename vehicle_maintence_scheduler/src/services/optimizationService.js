const Log = require('../../../logging_middleware/log');
const optimizeTasks = require('../utils/algorithms');

const optimizeDepotTasks = (vehicles, mechanicHours) => {

    Log("backend", "debug", "service", `Optimization started for depot (hours: ${mechanicHours})`);

    const result = optimizeTasks(vehicles, mechanicHours);

    Log("backend", "info", "service", "Optimization completed for depot");

    return result;
};

module.exports = {
    optimizeDepotTasks
};