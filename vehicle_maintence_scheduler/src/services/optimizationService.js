const optimizeTasks = require('../utils/algorithms');

const optimizeDepotTasks = (vehicles, mechanicHours) => {
    
    return optimizeTasks(vehicles, mechanicHours);
};

module.exports = {
    optimizeDepotTasks
};