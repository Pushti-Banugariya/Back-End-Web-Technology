const express = require("express")

const app = express()

app.get("/home", (req, res) => {
    res.send("Home page")
})
app.get("/about", (req, res) => {
    res.send("About page")
})
app.get("/contact", (req, res) => {
    res.send("Contact page")
})
app.get("/services", (req, res) => {
    res.send("Services page")
})
app.get("/help", (req, res) => {
    res.send("Help page")
})
app.use((req, res) => {
    res.send("No page found")
})

app.listen(3001, () => {
    console.log("Server started at @3001")
})