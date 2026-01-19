const axios = require('axios');

async function fetch_data(url) {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        throw new Error("Failed to fetch new data");
    }
}


module.exports = {fetch_data};