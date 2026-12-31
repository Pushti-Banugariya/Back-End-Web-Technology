const path=require("path")

const p="//folder//subfolder////file.txt"
const z=path.normalize(p)

console.log(z)