const app = require('./src/app')

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    // Replace this with the logging module
    console.log(`Server Running on port ${PORT}`)
})