//import dotenv from "dotenv";
import ENV from "../env.js"
import connectDB from "./config/databaseConnect.js";
import app from "./server.js";

const startServer = async () => {
    try {
        await connectDB();
        app.on("error",(error) => {
            console.log("error???", error);
            throw error;
        });
        app.listen(ENV.DB_PORT || 8000, () => {
            console.log(`server running on port ${ENV.DB_PORT}`);
        });
    } catch (error) {
        console.log("connection failure", error);
        process.exit(1);
    }
}

startServer();