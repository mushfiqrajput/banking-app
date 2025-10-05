const express = require('express')
const connectDb = require("./db");
const cors = require('cors')
const apiRouter = require('./routes/index')
const app = express()

connectDb()
 app.use(cors())

app.use(express.json())

app.use('/api/v1',apiRouter)

app.listen(3000)
