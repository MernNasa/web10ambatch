
// 1. Global level scope
// 2. Block level scope
// 3. function level scope
// 4. lexical scope


// 1. Global level scope

// var x=10
// let y=20
// const z=30

// console.log(x)
// console.log(y)
// console.log(z)

// if(true){
//     console.log(x)
//     console.log(y)
//     console.log(z)
// }
// function demo(){
//     console.log(x)
//     console.log(y)
//     console.log(z)
// }
// demo()

// 2. Block level scope

// if(true){
//     var x=10
//     let y=20
//     const z=30
//     console.log(x)
//     console.log(y)
//     console.log(z)
// }
// console.log("------")
// console.log(x)
// console.log(y)❌ 
// console.log(z) ❌ 

// 3. function level scope 

// function demo(){
//     var x=10
//     let y=20
//     const z=30
//     console.log(x)
//     console.log(y)
//     console.log(z)
// }
//     console.log(x)
//     console.log(y)
//     console.log(z)
// demo()

// 4. lexical scope
// child function can access the parent function variable with the help of lexical scope

function parent(){
    let money=2000
    function child(){
        console.log(money)
    }
    child()
}
parent()