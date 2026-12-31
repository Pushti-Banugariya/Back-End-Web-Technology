const numbers=[1,2,3,4]
numbers.forEach((num) => {
    console.log(num * 2)
});

const arr=numbers.map((num)=>{
     return num*3
})
console.log(arr)