const express = require("express")

const app = express()

app.get("/greet", (req, res) => {
    res.send("hello world")
})

app.listen(3001, () => {
    console.log("Server started at @3001")
})