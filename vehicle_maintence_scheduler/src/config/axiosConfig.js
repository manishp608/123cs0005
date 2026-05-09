const axios = require('axios');
require('dotenv').config()

const api = axios.create({
    baseURL: process.env.TEST_API_URL,
    headers: {
        Authorization: `Bearer ${process.env.TEST_API_TOKEN}`
    }
})

module.exports = api;