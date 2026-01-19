require('dotenv').config();

const math = require('./modules/math');
const api = require('./modules/api');

console.log("Addition : ",math.add(10,20));
console.log("Multiplication : ",math.mul(10,20));

async function run_api() {
    const data = await api.fetch_data(process.env.API_URL);
    console.log("API DATA :",data); 
}

run_api();