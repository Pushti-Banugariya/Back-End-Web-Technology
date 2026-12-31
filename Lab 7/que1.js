const http=require("http")


const server= http.createServer((req,res)=>{
    // res.setHeader("Content-Type","text/html")
    res.end("hello world")
})

server.listen(3001 , ()=>{
    console.log("Server started at @3001")
})