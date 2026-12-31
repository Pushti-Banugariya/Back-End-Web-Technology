const http = require("http")

const server=http.createServer((req,res)=>{
    if(req.url=='/home'){
        res.write("home page")
    }
    else if(req.url=='/about'){
        res.write("about page")
    }
    else if(req.url=='/contact'){
        res.write("contact page")
    }
    else if(req.url=='/services'){
        res.write("services page")
    }
    else if(req.url=='/help'){
        res.write("help page")
    }
    else{
        res.statusCode=404
        res.write("")
    }
    res.end()
})

server.listen(3003,()=>{
    console.log("Server started")
})