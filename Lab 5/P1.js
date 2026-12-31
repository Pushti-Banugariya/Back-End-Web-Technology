const child_process=require("child_process")
const { error } = require("console")
const { stderr, stdout } = require("process")

const version=child_process.exec("node --version",(error,stderr,stdout)=>{
    console.log(`${stdout}`)
    if(error){
        console.log(`${error}`)
    }
    else{
        console.log(`${stderr}`)
    }
})