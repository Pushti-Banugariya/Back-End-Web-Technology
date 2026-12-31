const fs=require("fs")

if(fs.existsSync("config.json")){
    console.log("exists")
}
else{
    console.log("doesnt exists")
}