const os=require("os")

const totalMemory=os.totalmem()
const freeMemory=os.freemem()

console.log("Total Memory in bytes: ",totalMemory)
console.log("Toatl Memory in GB: ",freeMemory)

console.log("Total Memory in GB: ",(os.freemem/(1024*1024*1024)).toFixed(2))
console.log("Total Memory in GB: ",(os.totalmem/(1024*1024*1024)).toFixed(2))
