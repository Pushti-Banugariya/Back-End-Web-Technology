const path=require("path")

let inputPath1="c://users/pushti"
let inputPath2="/users/pushti"
let inputPath3="users/pushti"

const a=path.isAbsolute(inputPath1)
const b=path.isAbsolute(inputPath2)
const c=path.isAbsolute(inputPath3)

console.log("First path is absolute ?:",a)
console.log("Second path is absolute? ",b)
console.log("Third path is absolute? ",c)
