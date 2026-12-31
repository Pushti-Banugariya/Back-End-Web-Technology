const fs=require("fs")

fs.unlink("temp.txt",(err)=>{
    if(err){
        console.log("Error message: ",err)
    }
    console.log("File deleted successfully")
})