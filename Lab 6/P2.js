const fs=require("fs")

console.log("Start")
fs.readFileSync("info.txt",'utf8')
console.log("file read successfully")


fs.readFile('data.txt','utf8',(err)=>{
    if(err){
        console.log("Error message: ",err)
    }
    console.log("File read successfully")
})
console.log("end")