//! function

// function Greet (){
//     console.log("Heloo sululu")
// }


// Greet()



// function add(x,y){
//     console.log(x+y)
// }

// add(10,20,30)

//! function with return statement.

// function add(x,y){
//     console.log("hello")
//     return x+y
//     console.log("tata")
// }

// var result=add(10,30)
// console.log(result)

// function demo(){
//     if(false){
//         return "sundari"
//     }
//     else{
//         return "Mala"
//     }
// }
// var res=demo()
// console.log(res)


//! default parameters

// function add(a=0,b=0){
//     console.log(a+b)
// }
// add()
// add(10,40)


//! types of functions

// 1.Named function
// 2.Anonymous function
// 3.function expression
// 4.Nested function
// 5.Function currying
// 6.Arrow function
// 7.Higher order function
// 8.callback function
// 9.IIFE (Immediately Invoked Function Expression)
// 10.Generator function.

// 1.Named function
// function demo(){
//     console.log("named function")
// }
// demo()

// 2.Anonymous function

// function (){
//     console.log("Anonymous function")
// }


//! 3.function expression
// var mam=function (){
//     console.log("Anonymous function")
// }
// mam()

// var x=function demo(){
//     console.log("demo function")
// }
// x()

//! Nested function
// function parent(){
//     console.log("parent")

//     function child(){
//         console.log("child")
//     }
//     child()
// }
// parent()


//! Arrow function (ES-6)
//! syntax: var fun=()=>{}

    // var demo=()=>{
    //     console.log("demo function")
    // }
    // demo()


//! normal function
//     function add(a){
//         return a
//     }
//   console.log(add(10))

//! arrow function

// var sum=(a,b)=>{
//     return a+b
// }
// console.log(sum(10,20))

//! implicit return 
// var sum=(a,b)=>(a+b)
// var sum=(a,b)=>{return a+b}
// console.log(sum(10,20))

// var greet=(name)=>{
//     return "hello " + name
// }
// console.log(greet("mala"))

// var greet=(name)=>"hello "+name
// console.log(greet("sundari"))

//! optional prameters braces
// if we have only one parameter then it became optional
// var greet=name=>"hello "+name

// console.log(greet("sundari"))


//! function currying
// along with the parent function calling statement, we can call child function also. 

// function parent(){
//     console.log("parent function")
//     function child(){
//         console.log("child function")
//     }
//     return child
// }
// parent()()

//! HOF -----> higher order function

// function printResult(x,y,task){

//     console.log(task(x,y))

// }

// printResult(10,20,(a,b)=>a+b)
// printResult(10,20,(a,b)=>a-b)
// printResult(10,20,(a,b)=>a*b)
// printResult(10,20,(a,b)=>a/b)
//! callback function
// A callback function is a function passed into another function as an argument, which is then invoked inside the outer function to complete an action.

//! 9.IIFE (Immediately Invoked Function Expression)

// (function)()

// (function demo(){console.log("demo")})()


//! Generator function
// it is a special type of function , we can stop the function execution and resume after some time with the help of yield keyword.

// syntax: 

// function* functionName(){ // code}
// yield

//! ex:


function* count(){
    for(var i=1;i<=5;i++){
        yield i;
    }
}
var gen=count()
console.log(gen.next().value)
console.log("some other code")
console.log(gen.next().value)