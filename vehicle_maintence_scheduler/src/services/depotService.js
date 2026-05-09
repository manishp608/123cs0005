const api = require('../config/axiosConfig')

const getDepots = async () => {
    try {
        const res = await api.get('/depots');
        console.log(res.data)
        return res.data.depots;
    } catch (error) {
        console.error("API ERROR:", error.response?.data || error.message);
        throw error;
    }
};

module.exports = {
    getDepots
}