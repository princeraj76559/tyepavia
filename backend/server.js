const app = require('./app/app')
const connectDB = require('./app/db/db')
const dotenv = require('dotenv')

dotenv.config()


const port=3000

connectDB()

app.listen(port,()=>{
    console.log("Server started on port: ",port)
})

