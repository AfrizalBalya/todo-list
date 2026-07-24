require('dotenv').config();
const express = require('express');
const logger = require('./Middleware/logger')
const connectDB = require('./db/config');
const cors = require('cors'); // agar frontend bisa akses backend


const app = express();
const port = process.env.PORT || 5000;
connectDB();


app.use(cors());
app.use(logger)
app.use(express.json())
 

const todoroutes = require('./Routes/Todoroutes');
app.use('/api/todos',todoroutes)


const authRouter = require('./Routes/authroutes');
app.use('/api/auth', authRouter)

const errorHandler = require('./Middleware/errorHandler');
app.use(errorHandler)


app.get('/', (req, res) => {
    res.send("HELLO WELCOME TO APP TO DO LIST")
})

app.use((req, res)=> {
    res.status(404).json({message: 'Route not found'})
})


app.listen(port, ()=>{
    console.log(`Server is runing on port: http://localhost:${port}`)
})