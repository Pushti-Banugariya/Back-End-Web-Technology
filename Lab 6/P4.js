const fs=require("fs")
 fs.appendFile("output.txt","Appending line. /n",(err)=>{
    if(err){
        console.log("Error message: ",err)
    }
    console.log("file appended successfully")
 })


 //for sync
// try{
//     fs.writeAppendSync("output.txt",'utf8')
// }
// catch(err){
//     console.log("Error: ",err)
// }