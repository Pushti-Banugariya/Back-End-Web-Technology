const fs=require("fs")

fs.copyFile("copy.txt","info.txt",(err)=>{
    if(err){
        console.log("Error message: ",err)
    }
    console.log("file copied successfully")
})