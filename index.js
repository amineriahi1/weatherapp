const express = require("express");
const cors = require("cors");
const app = express();
const fetch = require("node-fetch");
require('dotenv').config();
const port = 5000;
app.use(cors())
app.use(express.json())
app.get('/api/weather', async (req,res) =>{
    const {city}= req.query;
    try{
        const response = await fetch (`https://api.weatherapi.com/v1/forecast.json?key=${process.env.API_KEY}&q=${city}&days=7`);
        if(!response.ok){
            xonsole.error("weather api responded with status",response.status)
            return res.status(response.status).json({error: 'weather api error'})
        }
        const data = await response.json();
        res.json(data)

    } catch(e){
        console.error("weather app error: ",e);
        res.status(500).json({error: ' error fetching weather data'})
    }
})
app.listen(port, () => {
    console.log("port is running on port ",port);
});
