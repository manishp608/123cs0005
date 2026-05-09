const axios = require("axios");

const BASE_URL = process.env.TEST_API_URL;
const TOKEN = process.env.TEST_API_TOKEN;

const Log = async (stack, level, pkg, message) => {
    try {
        const payload = {
            stack,
            level,
            package: pkg,
            message
        };

        await axios.post(
            `${BASE_URL}/logs`,
            payload,
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

    } catch (err) {
        console.error("Log failed:", err);
    }
};

module.exports = Log;