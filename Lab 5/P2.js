const child=require("child_process")

const child =child_process.spawn("cmd",["/c","dir"]);

child.stderr.on('data',(data)=>{
    console.log(data)
})

child.stdout.on("data",function(data){
    console.log(data.toString())
})

