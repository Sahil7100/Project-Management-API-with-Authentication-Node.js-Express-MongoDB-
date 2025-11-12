import express from "express"
import cors from "cors"
import cookieparser from "cookie-parser";
const app = express();

// WINSTON MORGON LOGGER

import logger from "../logger.js";
import morgan from "morgan";

const morganFormat = ":method :url :status :response-time ms";

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

// app.use -> middlewares

// basic configuration
app.use(express.json({ limit:"16kb" }))
app.use(express.urlencoded({ extended:true , limit: "16kb" }))
app.use(express.static("public"))
app.use(cookieparser())

// Cors configuration
app.use(
    cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5137",
    credentials: true,
    methods: ["GET", "PUT", "POST", "PATCH", "DELETE", "OPTION"],
    allowedHeaders: ["Content-Type", "Authorization"],
    }),
);

// import the routes

import healthCheckRouter from "./routes/healthcheck.router.js"
import authRouter from "./routes/auth.router.js"

app.use("/api/v1/healthcheck", healthCheckRouter)
app.use("/api/v1/auth", authRouter)

app.get("/", (req,res) => {
    res.send("Welcome to Basecampy!")
})

export default app;