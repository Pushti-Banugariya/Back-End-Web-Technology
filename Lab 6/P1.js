const fs=require("fs")
 
console.log("Start")
fs.readFile('data.txt','utf8',(data,err)=>{
    if(err){
        console.log("Error message: ",err)
    }
    console.log("File read successfully")
})
console.log("End")