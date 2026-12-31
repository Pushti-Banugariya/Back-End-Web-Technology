const fs=require("fs")

fs.watch("watchme.txt",(eventType)=>{
    if(eventType=="change")  {
        console.log("file changed")
        return
    }
   
        console.log("no change in file")
    
})