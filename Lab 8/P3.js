const express = require("express")
const fs = require("fs")

const app = express()

app.get("/read", (req, res) => {
    fs.readFile("file.txt", (err, data) => {
        if (err) {
            res.end("Error in file")
        }
        else {
            res.json(data.toString())
        }
    })
})

app.listen(3001, () => {
    console.log("Server started at @3001")
})