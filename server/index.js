const express = require('express'); 
const app = express(); 
app.use(express.json());

const dotEnv = require('dotenv')
const connectDB = require('./dbConfig.js')

dotEnv.config();

connectDB();

const userRoutes = require("./routes/userRoute.js");

app.use('/api/auth', userRoutes);


app.listen(8080, () => {
    console.log("Server started....")
})