const express = require('express')
const app = express()

app.use(express.json())

const userRoutes = require('./routes/users')

app.get('/status', (req, res) => {
    res.json({ message: 'server is running' })
})

app.use('/users', userRoutes)

app.use((req, res) => {
    res.status(404).json({ error: 'that route doesnt exist' })
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`)
})