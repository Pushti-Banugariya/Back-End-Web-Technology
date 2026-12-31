const os=require("os")

const cpu=os.cpus()

console.log("Number of CPU cores: ",cpu.length)

for(let i=0;i<cpu.length;i++)
{
    console.log("Model Name of core: ",cpu)
}

console.log("Network interface details: ",os.networkInterfaces())

