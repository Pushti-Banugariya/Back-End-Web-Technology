const  fs  = require("fs")
const http = require("http")

const server=http.createServer((req,res)=>{
    if(req.url==='/'){
        fs.readFile("contact.txt",(err,data)=>{
            if(err){
                res.end("Error file")
            }
            res.end(data)
        })
    }
    // else if(req=='/about'){
    //     res.end("about page")
    // }
})

server.listen(3004,()=>{
    console.log("server started at 3004")
})