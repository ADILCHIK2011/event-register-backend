require("dotenv").config()
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/database")
const eventRouter = require("./routers/event.router.js")
const guestRouter = require("./routers/guest.router.js")
const userRouter = require("./routers/user.router.js")
const app = express()
app.use(express.json())
app.use(cors())


connectDB()
app.use("/events", eventRouter)
app.use("/guests", guestRouter);
app.use("/auth", userRouter);


app.listen(process.env.PORT || 3006, () => {
    console.log("Backend ishlayopti");
})