const app = require('./src/app')
const Log = require('../logging_middleware/log')

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`)
    Log("backend", "info", "repository", "The server is running")
})