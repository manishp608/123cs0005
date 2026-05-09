const api = require('../config/axiosConfig')

const getVehicles = async () => {
    try {
    const response = await api.get('/vehicles');
    return response.data.vehicles;
    }
    catch (err) {
        console.error(err.response?.data || err.message);
        return [];
    }
}

module.exports = {
    getVehicles
}