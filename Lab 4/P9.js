const os=require("os")

console.log("Running time in secs: ",os.uptime())
console.log("Running time in hours: ",(os.uptime()/3600).toFixed(2))