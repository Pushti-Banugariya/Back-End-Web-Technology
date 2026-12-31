const fs=require("fs")

fs.writeFile('output.txt',"Hello from node-js",(err)=>{
    if(err){
        console.log("Error message: ",err)
    }
    console.log("File written successfully")
})

//for sync
try{
    fs.writeFileSync("output.txt",'utf8')
}
catch(err){
    console.log("Error: ",err)
}


// fdatasync.writeFile("output.txt",'utf8')
// .then("File written successfully")
// .catch((err)=>{
//     console.log(err)
// })