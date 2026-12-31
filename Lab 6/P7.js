const fs=require("fs")

fs.readdir("documents",(err,data)=>{
    if(err){
        console.log("Error message: ",err)
    }
    data.forEach(data=>{
        console.log(data)
    })
    console.log("File listed successfully")
})

