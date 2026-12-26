// Vercel serverless entry point. The Express app is exported as the request
// handler, so no port is opened here. server.js is still used for local dev.
const app = require("../app")
const { connectDB } = require("../config/connectDB")

let connection

const handler = async (req, res) => {
    if (!connection) connection = connectDB()
    await connection
    return app(req, res)
}

module.exports = handler
