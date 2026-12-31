const fs=require("fs")

fs.mkdir("my-data",(eventType)=>{
    if(eventType=="EEXIST"){
        console.log("File already exist")
    }
    if(eventType){
        console.log("Error: ",eventType)
    }
    console.log("File Created successfully")
})