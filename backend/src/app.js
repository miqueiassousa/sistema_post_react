const express = require('express')
const app = express()
const sequelize = require('./config/db')
const postRoutes = require('./routes/postRoutes')
const cors = require('cors')

app.use(cors())               // <-- IMPORTANTE
app.use(express.json())

app.use(postRoutes)

sequelize.sync().then(() => {
  app.listen(8083, () => {
    console.log('API rodando em http://localhost:8083')
  })
})
